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

const { revalidatePath } = await import("next/cache");
const { requireAdmin } = await import("@/features/auth/lib/currentAdmin");
const { getCurrentSite } = await import("@/features/sites/lib/currentSite");
const { saveArticle } = await import("../services/articlesRepository");
const { saveArticleDraftFromJson } = await import("./saveArticleDraftFromJson");

const SITE = { id: "langtang", name: "Trek Langtang", language: "en", extraLanguages: ["de"], currency: "USD", languageCurrencies: {}, regionId: null } as unknown as Site;
const ARTICLE_ID = "5a8d2f9e-1c2b-4e7a-9f10-7b3c6d5e4a21";

const save = (json: unknown) => {
  const formData = new FormData();
  formData.set("json", typeof json === "string" ? json : JSON.stringify(json));
  return saveArticleDraftFromJson(SITE.id, { status: "idle" }, formData);
};

describe("Save as draft from a blog JSON", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getCurrentSite).mockResolvedValue(SITE);
    vi.mocked(saveArticle).mockResolvedValue({ ok: true, articleId: ARTICLE_ID });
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
    expect(state).toMatchObject({ status: "error", problems: ['Unknown field "status": remove it, or check its name.', 'Unknown field "authorId": remove it, or check its name.'] });
    expect(saveArticle).not.toHaveBeenCalled();
  });

  it("refuses when “Working on” changed, or the JSON isn't in the main language", async () => {
    expect(await save({ ...BLOG_ENTRY.sample, language: "de" })).toMatchObject({ message: expect.stringContaining("This JSON is in German") });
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
});
