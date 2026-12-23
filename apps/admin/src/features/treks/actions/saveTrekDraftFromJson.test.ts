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

const { revalidatePath } = await import("next/cache");
const { requireAdmin } = await import("@/features/auth/lib/currentAdmin");
const { getCurrentSite } = await import("@/features/sites/lib/currentSite");
const { listRegionOptions, saveTrek } = await import("../services/treksRepository");
const { saveTrekDraftFromJson } = await import("./saveTrekDraftFromJson");

const REGION = { id: "8b0e6a0c-6f3a-4d3e-9a59-1f2f1d6b7a10", name: "Annapurna", monthRatings: Array.from({ length: 12 }, () => "best" as const) };
const SITE = { id: "mardi", name: "Mardi Trekking", language: "en", extraLanguages: ["de"], currency: "USD", languageCurrencies: {}, regionId: REGION.id } as unknown as Site;
const TREK_ID = "2f6f7c55-3f43-4f6f-8a0e-2c0b8a4f1b22";

const save = (json: unknown, regionId = REGION.id) => {
  const formData = new FormData();
  formData.set("json", typeof json === "string" ? json : JSON.stringify(json));
  formData.set("regionId", regionId);
  return saveTrekDraftFromJson(SITE.id, { status: "idle" }, formData);
};

describe("Save as draft from a trek JSON", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getCurrentSite).mockResolvedValue(SITE);
    vi.mocked(listRegionOptions).mockResolvedValue([REGION]);
    vi.mocked(saveTrek).mockResolvedValue({ ok: true, trekId: TREK_ID });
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
    expect(state).toMatchObject({ status: "error", problems: ['Unknown field "status": remove it, or check its name.', 'Unknown field "regionId": remove it, or check its name.'] });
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

  it("adds a new trek only in the main language", async () => {
    const state = await save({ ...TREK_ENTRY.sample, language: "de" });
    expect(state).toMatchObject({ status: "error", message: expect.stringContaining("This JSON is in German") });
    expect(saveTrek).not.toHaveBeenCalled();
  });

  it("checks the JSON again on the server, whatever the browser said", async () => {
    const state = await save({ ...TREK_ENTRY.sample, name: "x".repeat(500) });
    expect(state).toMatchObject({ status: "error", problems: ["Trek name: use 120 characters or fewer (it has 500)."] });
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
