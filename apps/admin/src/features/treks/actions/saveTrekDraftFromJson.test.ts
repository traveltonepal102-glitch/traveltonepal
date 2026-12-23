import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Site } from "@/features/sites/types";

import { TREK_ENTRY } from "../json-entry/trekEntry";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`redirect:${url}`);
  }),
}));
vi.mock("@/features/auth/lib/currentAdmin", () => ({ requireAdmin: vi.fn() }));
vi.mock("@/features/sites/lib/currentSite", () => ({ getCurrentSite: vi.fn() }));
vi.mock("../services/treksRepository", () => ({ listRegionOptions: vi.fn(), saveTrek: vi.fn() }));
vi.mock("../services/trekListIds", () => ({ getTrekListIds: vi.fn() }));

const { revalidatePath } = await import("next/cache");
const { requireAdmin } = await import("@/features/auth/lib/currentAdmin");
const { getCurrentSite } = await import("@/features/sites/lib/currentSite");
const { listRegionOptions, saveTrek } = await import("../services/treksRepository");
const { getTrekListIds } = await import("../services/trekListIds");
const { saveTrekDraftFromJson } = await import("./saveTrekDraftFromJson");

const REGION = { id: "8b0e6a0c-6f3a-4d3e-9a59-1f2f1d6b7a10", name: "Annapurna", monthRatings: Array.from({ length: 12 }, () => "best" as const) };
const SITE = { id: "mardi", name: "Mardi Trekking", language: "en", extraLanguages: ["de"], currency: "USD", languageCurrencies: {}, regionId: REGION.id } as unknown as Site;
const TREK_ID = "2f6f7c55-3f43-4f6f-8a0e-2c0b8a4f1b22";

const idOf = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const LIST_IDS = { dayIds: [1, 2, 3].map(idOf), priceIds: [11, 12, 13, 14, 15].map(idOf) };

const asText = (json: unknown) => (typeof json === "string" ? json : JSON.stringify(json));

const save = (json: unknown, regionId = REGION.id, german?: unknown) => {
  const formData = new FormData();
  formData.set("json-en", asText(json));
  if (german !== undefined) formData.set("json-de", asText(german));
  formData.set("regionId", regionId);
  return saveTrekDraftFromJson(SITE.id, { status: "idle" }, formData);
};

/** The sample's German version: other words, and shared values Claude got wrong (they are the English JSON's). */
const GERMAN = {
  ...TREK_ENTRY.sample,
  language: "de",
  slug: "mardi-himal-trek-5-tage",
  name: "Mardi-Himal-Trek in 5 Tagen",
  difficulty: "challenging",
  grade: 4,
  groupPrices: (TREK_ENTRY.sample.groupPrices as Record<string, unknown>[]).map((price, index) => ({ ...price, label: `Gruppe ${index + 1}`, price: 999 })),
};

describe("Save as draft from a trek JSON", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(saveTrek).mockReset();
    vi.mocked(getCurrentSite).mockResolvedValue(SITE);
    vi.mocked(listRegionOptions).mockResolvedValue([REGION]);
    vi.mocked(saveTrek).mockResolvedValue({ ok: true, trekId: TREK_ID });
    vi.mocked(getTrekListIds).mockResolvedValue(LIST_IDS);
  });

  it("saves the sample as a new draft in the picked region, then opens the editor", async () => {
    await expect(save(TREK_ENTRY.sample)).rejects.toThrow(`redirect:/treks/${TREK_ID}?added=1`);
    expect(requireAdmin).toHaveBeenCalled();
    const [values, trekId, siteId, translation] = vi.mocked(saveTrek).mock.calls[0];
    expect([trekId, siteId, translation]).toEqual([null, SITE.id, undefined]);
    expect(values).toMatchObject({ status: "draft", regionId: REGION.id, name: TREK_ENTRY.sample.name, days: 3, guideIds: [], similarTrekIds: [] });
    expect(revalidatePath).toHaveBeenCalledWith("/treks");
  });

  it("never takes a status, ids or photos from the JSON", async () => {
    const state = await save({ ...TREK_ENTRY.sample, status: "published", regionId: REGION.id });
    expect(state).toMatchObject({ status: "error", problems: ['English JSON: Unknown field "status": remove it, or check its name.', 'English JSON: Unknown field "regionId": remove it, or check its name.'] });
    expect(saveTrek).not.toHaveBeenCalled();
  });

  it("asks for a region from the list", async () => {
    for (const regionId of ["", "6c1d1f3e-0000-4000-8000-000000000000", "not-an-id"]) {
      expect(await save(TREK_ENTRY.sample, regionId)).toEqual({ status: "error", message: "Pick the region this trek is in.", problems: [] });
    }
    expect(saveTrek).not.toHaveBeenCalled();
  });

  it("refuses when “Working on” changed since the page opened", async () => {
    vi.mocked(getCurrentSite).mockResolvedValue({ ...SITE, id: "langtang" });
    expect(await save(TREK_ENTRY.sample)).toMatchObject({ status: "error", message: expect.stringContaining("“Working on” changed") });
    expect(saveTrek).not.toHaveBeenCalled();
  });

  it("takes only English JSON in the English box", async () => {
    const state = await save({ ...TREK_ENTRY.sample, language: "de" });
    expect(state).toMatchObject({ status: "error", problems: [expect.stringContaining('English JSON: This is the English JSON, so "language" must be "en"')] });
    expect(saveTrek).not.toHaveBeenCalled();
  });

  it("saves the German JSON as the new trek's German text: its words, the English JSON's shared values", async () => {
    await expect(save(TREK_ENTRY.sample, REGION.id, GERMAN)).rejects.toThrow(`redirect:/treks/${TREK_ID}?added=1`);
    expect(saveTrek).toHaveBeenCalledTimes(2);
    const [values, trekId, siteId, translation] = vi.mocked(saveTrek).mock.calls[1];
    expect([trekId, siteId, translation]).toEqual([TREK_ID, SITE.id, { language: "de", fields: { slug: GERMAN.slug, isPublished: false } }]);
    expect(values).toMatchObject({ name: GERMAN.name, slug: TREK_ENTRY.sample.slug, difficulty: TREK_ENTRY.sample.difficulty, status: "draft", regionId: REGION.id });
    expect(values.itinerary.map((day) => day.id)).toEqual(LIST_IDS.dayIds);
    expect(values.groupPrices.map(({ id, label, priceUsd }) => [id, label, priceUsd])).toEqual(
      (TREK_ENTRY.sample.groupPrices as { price: number }[]).map((price, index) => [LIST_IDS.priceIds[index], `Gruppe ${index + 1}`, price.price]),
    );
  });

  it("saves the German prices when German has its own currency", async () => {
    vi.mocked(getCurrentSite).mockResolvedValue({ ...SITE, languageCurrencies: { de: "EUR" } } as Site);
    await expect(save(TREK_ENTRY.sample, REGION.id, GERMAN)).rejects.toThrow("redirect:");
    expect(vi.mocked(saveTrek).mock.calls[1][0].groupPrices.map((price) => price.priceUsd)).toEqual([999, 999, 999, 999, 999]);
  });

  it("refuses German JSON whose days don't match the English ones, before saving anything", async () => {
    const shorter = { ...GERMAN, itinerary: (TREK_ENTRY.sample.itinerary as unknown[]).slice(0, 2) };
    expect(await save(TREK_ENTRY.sample, REGION.id, shorter)).toMatchObject({
      status: "error",
      problems: ["German JSON: Days: the English JSON has 3 days and this one has 2. Every language has the same days, in the same order: translate them, don't add or leave out any."],
    });
    expect(saveTrek).not.toHaveBeenCalled();
  });

  it("saves the German text without its address when that address is taken in German", async () => {
    vi.mocked(saveTrek).mockResolvedValueOnce({ ok: true, trekId: TREK_ID }).mockResolvedValueOnce({ ok: false, reason: "translation_slug_taken" });
    await expect(save(TREK_ENTRY.sample, REGION.id, GERMAN)).rejects.toThrow(`redirect:/treks/${TREK_ID}?added=1`);
    expect(vi.mocked(saveTrek).mock.calls[2][3]).toEqual({ language: "de", fields: { slug: "", isPublished: false } });
  });

  it("says the trek was saved without its German text when that fails, and links to it instead of saving again", async () => {
    vi.mocked(saveTrek).mockResolvedValueOnce({ ok: true, trekId: TREK_ID }).mockResolvedValueOnce({ ok: false, reason: "failed" });
    expect(await save(TREK_ENTRY.sample, REGION.id, GERMAN)).toMatchObject({ status: "error", message: expect.stringContaining("its German text couldn't be saved"), savedHref: `/treks/${TREK_ID}` });
    expect(revalidatePath).toHaveBeenCalledWith("/treks");
  });

  it("checks the JSON again on the server, whatever the browser said", async () => {
    const state = await save({ ...TREK_ENTRY.sample, name: "x".repeat(500) });
    expect(state).toMatchObject({ status: "error", problems: ["English JSON: Trek name: use 120 characters or fewer (it has 500)."] });
    expect(await save("{ not json")).toMatchObject({ status: "error" });
    expect(saveTrek).not.toHaveBeenCalled();
  });

  it("says when the web address is taken, as a problem to fix in the JSON", async () => {
    vi.mocked(saveTrek).mockResolvedValue({ ok: false, reason: "slug_taken" });
    expect(await save(TREK_ENTRY.sample)).toEqual({
      status: "error",
      message: "That web address is already used.",
      problems: [`Web address: another trek on this website already uses "${TREK_ENTRY.sample.slug}". Change "slug" in the JSON.`],
    });
  });

  it("keeps the page when the database fails", async () => {
    vi.mocked(saveTrek).mockResolvedValue({ ok: false, reason: "failed" });
    expect(await save(TREK_ENTRY.sample)).toMatchObject({ status: "error", message: expect.stringContaining("couldn't be saved") });
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("saves nothing for someone not signed in as an admin", async () => {
    vi.mocked(requireAdmin).mockRejectedValueOnce(new Error("redirect:/login"));
    await expect(save(TREK_ENTRY.sample)).rejects.toThrow("redirect:/login");
    expect(saveTrek).not.toHaveBeenCalled();
  });
});
