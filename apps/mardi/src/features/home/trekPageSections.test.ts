import { describe, expect, it } from "vitest";

import { columnBlocks, mosaicPhotosOf, showsWhyBook } from "./trekPageSections";
import type { HomeSectionKey, HomeTrek } from "./types";

const months: HomeTrek["months"] = { heading: "Dates and availability", line: { type: "doc", content: [] }, ratings: [] };
const trek = (sections: HomeSectionKey[], hasMonths = true) => ({ sections, months: hasMonths ? months : null });
const content = { hasReviews: true, hasStory: true };

describe("columnBlocks", () => {
  it("puts the highlights under the overview, where the first of the two is", () => {
    expect(columnBlocks(trek(["highlights", "itinerary", "intro"]), content)).toEqual([
      { kind: "overview", hasHighlights: true },
      { kind: "section", key: "itinerary" },
    ]);
    expect(columnBlocks(trek(["itinerary", "highlights"]), content)).toEqual([
      { kind: "section", key: "itinerary" },
      { kind: "overview", hasHighlights: true },
    ]);
  });

  it("gathers the useful topics where the last one is, in the trek's order", () => {
    expect(columnBlocks(trek(["suitability", "itinerary", "packing", "field_guide", "faq"]), content)).toEqual([
      { kind: "section", key: "itinerary" },
      { kind: "useful", topics: ["suitability", "packing", "field_guide"] },
      { kind: "section", key: "faq" },
    ]);
  });

  it("leaves out what the website or the trek has nothing for, and what stands outside the column", () => {
    const all: HomeSectionKey[] = ["reviews", "founder", "pricing", "why_book", "consultation", "booking_cta", "faq"];
    expect(columnBlocks(trek(all, false), { hasReviews: false, hasStory: false })).toEqual([{ kind: "section", key: "faq" }]);
    expect(columnBlocks(trek(all), content).map((block) => block.kind === "section" && block.key)).toEqual(["reviews", "founder", "pricing", "faq"]);
  });
});

describe("showsWhyBook", () => {
  it("needs the trek's section and the website's promises", () => {
    expect(showsWhyBook({ sections: ["why_book"] }, true)).toBe(true);
    expect(showsWhyBook({ sections: ["why_book"] }, false)).toBe(false);
    expect(showsWhyBook({ sections: ["faq"] }, true)).toBe(false);
  });
});

describe("mosaicPhotosOf", () => {
  it("puts the page's photo first, once", () => {
    const photos = [{ src: "a", alt: "" }, { src: "b", alt: "" }];
    expect(mosaicPhotosOf(photos, photos[1]).map((photo) => photo.src)).toEqual(["b", "a"]);
    expect(mosaicPhotosOf(photos, { src: "top", alt: "" }).map((photo) => photo.src)).toEqual(["top", "a", "b"]);
    expect(mosaicPhotosOf(photos, undefined)).toEqual(photos);
  });
});
