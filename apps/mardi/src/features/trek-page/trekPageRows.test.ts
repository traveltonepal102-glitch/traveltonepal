import type { WebTrekPageRow, WebTrekRow } from "@ttn/site-data/database.types";
import { describe, expect, it } from "vitest";

import { toTrekSeo, toTrekTop } from "./trekPageRows";

const summary = { name: "Mardi Trekking", summary: " Two hidden villages. ", cover_id: "cover", published_at: "2026-10-23T00:00:00Z", updated_at: "2026-11-03T00:00:00Z" } as WebTrekRow;
const page = { headline: "", seo_title: "", seo_description: "", share_id: null } as unknown as WebTrekPageRow;

describe("toTrekTop", () => {
  it("uses the headline, else the name", () => {
    expect(toTrekTop(summary, page, "en").heading).toBe("Mardi Trekking");
    expect(toTrekTop(summary, { ...page, headline: "Poon Hill in 5 days" }, "en").heading).toBe("Poon Hill in 5 days");
    expect(toTrekTop(summary, page, "en").intro).toBe("Two hidden villages.");
  });

  it("offers the days by their number when the trek has one", () => {
    expect(toTrekTop(summary, page, "en").secondLabel).toBe("See the itinerary");
    expect(toTrekTop({ ...summary, days: 7 }, page, "en").secondLabel).toBe("See the 7 days");
  });

  it("writes its buttons in German on a German page", () => {
    expect(toTrekTop({ ...summary, days: 7 }, page, "de")).toMatchObject({ buttonLabel: "Trek planen", secondLabel: "Die 7 Tage ansehen" });
    expect(toTrekTop(summary, page, "de").secondLabel).toBe("Zum Reiseverlauf");
  });
});

describe("toTrekSeo", () => {
  it("falls back to the trek's name, summary and cover", () => {
    const seo = toTrekSeo(summary, page, "https://photos", true);
    expect(seo.title).toBe("Mardi Trekking");
    expect(seo.description).toBe("Two hidden villages.");
    expect(seo.shareImageBase).toContain("https://photos/cover");
  });

  it("falls back to the website's share picture without a cover", () => {
    expect(toTrekSeo({ ...summary, cover_id: null }, page, "https://photos", true, "https://site/share.jpg").shareImageBase).toBe("https://site/share.jpg");
  });

  it("prefers what the Google card says", () => {
    const seo = toTrekSeo(summary, { ...page, seo_title: "Title", seo_description: "Text", share_id: "chosen" }, "https://photos", false);
    expect(seo).toMatchObject({ title: "Title", description: "Text", isLive: false });
    expect(seo.shareImageBase).toContain("https://photos/chosen");
  });
});
