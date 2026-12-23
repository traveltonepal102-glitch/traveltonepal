import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Site } from "@/features/sites/types";

import { BLOG_ENTRY } from "../json-entry/blogEntry";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`redirect:${url}`);
  }),
}));
vi.mock("@/features/auth/lib/currentAdmin", () => ({ requireAdmin: vi.fn() }));
vi.mock("@/features/sites/lib/currentSite", () => ({ getCurrentSite: vi.fn() }));
vi.mock("../services/articlesRepository", () => ({ saveArticle: vi.fn() }));
vi.mock("../services/articleSectionIds", () => ({ getArticleSectionIds: vi.fn() }));

const { revalidatePath } = await import("next/cache");
const { requireAdmin } = await import("@/features/auth/lib/currentAdmin");
const { getCurrentSite } = await import("@/features/sites/lib/currentSite");
const { saveArticle } = await import("../services/articlesRepository");
const { getArticleSectionIds } = await import("../services/articleSectionIds");
const { saveArticleDraftFromJson } = await import("./saveArticleDraftFromJson");

const SITE = { id: "langtang", name: "Trek Langtang", language: "en", extraLanguages: ["de"], currency: "USD", languageCurrencies: {}, regionId: null } as unknown as Site;
const ARTICLE_ID = "5a8d2f9e-1c2b-4e7a-9f10-7b3c6d5e4a21";

const SECTIONS = BLOG_ENTRY.sample.sections as Record<string, unknown>[];
const SECTION_IDS = SECTIONS.map((_section, index) => `00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`);

const asText = (json: unknown) => (typeof json === "string" ? json : JSON.stringify(json));

const save = (json: unknown, german?: unknown) => {
  const formData = new FormData();
  formData.set("json-en", asText(json));
  if (german !== undefined) formData.set("json-de", asText(german));
  return saveArticleDraftFromJson(SITE.id, { status: "idle" }, formData);
};

/** The sample's German version: other words, and a callout tone Claude changed (shared: the English JSON's). */
const GERMAN = {
  ...BLOG_ENTRY.sample,
  language: "de",
  slug: "melamchi-ratgeber",
  title: "Melamchi: der Ratgeber",
  topic: "health",
  sections: SECTIONS.map((section) => (section.type === "callout" ? { ...section, tone: "note" } : section)),
};

describe("Save as draft from a blog JSON", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getCurrentSite).mockResolvedValue(SITE);
    vi.mocked(saveArticle).mockReset();
    vi.mocked(saveArticle).mockResolvedValue({ ok: true, articleId: ARTICLE_ID });
    vi.mocked(getArticleSectionIds).mockResolvedValue(SECTION_IDS);
  });

  it("saves the sample as a new draft with every section, then opens the editor", async () => {
    await expect(save(BLOG_ENTRY.sample)).rejects.toThrow(`redirect:/travel-guides/${ARTICLE_ID}?added=1`);
    expect(requireAdmin).toHaveBeenCalled();
    const [values, articleId, siteId, translation] = vi.mocked(saveArticle).mock.calls[0];
    expect([articleId, siteId, translation]).toEqual([null, SITE.id, undefined]);
    expect(values).toMatchObject({ status: "draft", title: BLOG_ENTRY.sample.title, authorId: null, coverPhotoId: null, isFeatured: false });
    expect(values.sections).toHaveLength((BLOG_ENTRY.sample.sections as unknown[]).length);
    expect(revalidatePath).toHaveBeenCalledWith("/travel-guides", "layout");
  });

  it("never takes a status, an author or a photo from the JSON", async () => {
    const state = await save({ ...BLOG_ENTRY.sample, status: "published", authorId: "x" });
    expect(state).toMatchObject({ status: "error", problems: ['English JSON: Unknown field "status": remove it, or check its name.', 'English JSON: Unknown field "authorId": remove it, or check its name.'] });
    expect(saveArticle).not.toHaveBeenCalled();
  });

  it("refuses when “Working on” changed, or the English box holds another language", async () => {
    expect(await save({ ...BLOG_ENTRY.sample, language: "de" })).toMatchObject({ problems: [expect.stringContaining('English JSON: This is the English JSON, so "language" must be "en"')] });
    vi.mocked(getCurrentSite).mockResolvedValue({ ...SITE, id: "mardi" });
    expect(await save(BLOG_ENTRY.sample)).toMatchObject({ message: expect.stringContaining("“Working on” changed") });
    expect(saveArticle).not.toHaveBeenCalled();
  });

  it("checks the sections again on the server", async () => {
    const state = await save({ ...BLOG_ENTRY.sample, sections: [{ type: "photo", url: "https://example.com/a.jpg" }] });
    expect(state).toMatchObject({ status: "error", problems: [expect.stringContaining("Section 1 › Type: must be one of")] });
    expect(saveArticle).not.toHaveBeenCalled();
  });

  it("says when the web address is taken, and keeps the page when the database fails", async () => {
    vi.mocked(saveArticle).mockResolvedValueOnce({ ok: false, reason: "slug_taken" });
    expect(await save(BLOG_ENTRY.sample)).toMatchObject({ problems: [`Web address: another travel guide on this website already uses "${BLOG_ENTRY.sample.slug}". Change "slug" in the JSON.`] });
    vi.mocked(saveArticle).mockResolvedValueOnce({ ok: false, reason: "failed" });
    expect(await save(BLOG_ENTRY.sample)).toMatchObject({ message: expect.stringContaining("couldn't be saved") });
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("saves the German JSON as the new post's German text: its words, the English JSON's shared values and sections", async () => {
    await expect(save(BLOG_ENTRY.sample, GERMAN)).rejects.toThrow(`redirect:/travel-guides/${ARTICLE_ID}?added=1`);
    expect(saveArticle).toHaveBeenCalledTimes(2);
    const [values, articleId, siteId, translation] = vi.mocked(saveArticle).mock.calls[1];
    expect([articleId, siteId, translation]).toEqual([ARTICLE_ID, SITE.id, { language: "de", fields: { slug: GERMAN.slug, isPublished: false } }]);
    expect(values).toMatchObject({ title: GERMAN.title, slug: BLOG_ENTRY.sample.slug, topic: BLOG_ENTRY.sample.topic, status: "draft" });
    expect(values.sections.map((section) => section.id)).toEqual(SECTION_IDS);
    expect(values.sections.find((section) => section.type === "callout")).toMatchObject({ tone: "warning" });
  });

  it("refuses German JSON whose sections don't match the English ones, before saving anything", async () => {
    const swapped = { ...GERMAN, sections: [SECTIONS[1], SECTIONS[0], ...SECTIONS.slice(2)] };
    expect(await save(BLOG_ENTRY.sample, swapped)).toMatchObject({
      problems: [
        'German JSON: Sections › Section 1: it is "Table" here but "Quick answer" in the English JSON. Every language has the same sections, in the same order.',
        'German JSON: Sections › Section 2: it is "Quick answer" here but "Table" in the English JSON. Every language has the same sections, in the same order.',
      ],
    });
    expect(saveArticle).not.toHaveBeenCalled();
  });

  it("says the post was saved without its German text when that fails, and links to it", async () => {
    vi.mocked(saveArticle).mockResolvedValueOnce({ ok: true, articleId: ARTICLE_ID }).mockResolvedValueOnce({ ok: false, reason: "failed" });
    expect(await save(BLOG_ENTRY.sample, GERMAN)).toMatchObject({ message: expect.stringContaining("its German text couldn't be saved"), savedHref: `/travel-guides/${ARTICLE_ID}` });
  });
});
