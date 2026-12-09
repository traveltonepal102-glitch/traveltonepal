import { describe, expect, it } from "vitest";

import { LOADED_WEBSITES_FIELD, readLoadedPlacements, readReviewForm, readReviewWebsites, reviewSchema, trekFieldOf } from "./reviewSchema";

const TREK_ID = "33333333-3333-4333-8333-333333333333";
const OTHER_TREK_ID = "22222222-2222-4222-8222-222222222222";

const FORM = {
  businessSiteId: "langtang",
  source: "google",
  url: "https://maps.app.goo.gl/AbC123",
  reviewerName: " Anna Schmidt ",
  reviewerCountry: "",
  rating: "5",
  title: "",
  quote: "Best trek of our lives.",
  reviewedOn: "2026-10-01",
  photoId: "",
  photoIds: [] as string[],
};

describe("reviewSchema", () => {
  it("accepts a pasted Google review about the company", () => {
    expect(reviewSchema.parse(FORM)).toEqual({ ...FORM, reviewerName: "Anna Schmidt", rating: 5, photoId: null });
  });

  it("needs the review's own secure link, its text and its stars", () => {
    expect(reviewSchema.safeParse({ ...FORM, url: "" }).success).toBe(false);
    expect(reviewSchema.safeParse({ ...FORM, url: "http://maps.app.goo.gl/AbC123" }).success).toBe(false);
    expect(reviewSchema.safeParse({ ...FORM, quote: "   " }).success).toBe(false);
    expect(reviewSchema.safeParse({ ...FORM, rating: "6" }).success).toBe(false);
  });

  it("needs whose review it is and a known review site", () => {
    expect(reviewSchema.safeParse({ ...FORM, businessSiteId: "" }).success).toBe(false);
    expect(reviewSchema.safeParse({ ...FORM, source: "yelp" }).success).toBe(false);
  });

  it("refuses a date in the future or that doesn't exist", () => {
    expect(reviewSchema.safeParse({ ...FORM, reviewedOn: "2999-01-01" }).success).toBe(false);
    expect(reviewSchema.safeParse({ ...FORM, reviewedOn: "2026-02-30" }).success).toBe(false);
  });

  it("keeps the reviewer photo's id, and refuses one that isn't an id", () => {
    const photoId = "11111111-1111-4111-8111-111111111111";
    expect(reviewSchema.parse({ ...FORM, photoId }).photoId).toBe(photoId);
    expect(reviewSchema.safeParse({ ...FORM, photoId: "not-an-id" }).success).toBe(false);
  });

  it("keeps the photos posted with the review in order, up to ten real ids", () => {
    const ids = Array.from({ length: 11 }, (_, index) => `11111111-1111-4111-8111-${String(index).padStart(12, "0")}`);
    expect(reviewSchema.parse({ ...FORM, photoIds: ids.slice(0, 3) }).photoIds).toEqual(ids.slice(0, 3));
    expect(reviewSchema.safeParse({ ...FORM, photoIds: ids }).success).toBe(false);
    expect(reviewSchema.safeParse({ ...FORM, photoIds: ["not-an-id"] }).success).toBe(false);
  });

  it("reads every photo field of the form, in order, and none as none", () => {
    const data = new FormData();
    data.append("photoIds", "b");
    data.append("photoIds", "a");
    expect(readReviewForm(data).photoIds).toEqual(["b", "a"]);
    expect(readReviewForm(new FormData()).photoIds).toEqual([]);
  });

});

describe("readReviewWebsites", () => {
  const data = (fields: [string, string][]) => {
    const form = new FormData();
    for (const [name, value] of fields) form.append(name, value);
    return form;
  };

  it("keeps the ticked websites in the websites' order, each with its treks in order, or none", () => {
    const form = data([
      ["websites", "langtang"],
      ["websites", "ttn"],
      [trekFieldOf("langtang"), OTHER_TREK_ID],
      [trekFieldOf("langtang"), TREK_ID],
      [trekFieldOf("langtang"), OTHER_TREK_ID],
      [trekFieldOf("everest"), TREK_ID],
    ]);
    expect(readReviewWebsites(form, ["ttn", "everest", "langtang"])).toEqual({
      ok: true,
      placements: [
        { siteId: "ttn", trekIds: [] },
        { siteId: "langtang", trekIds: [OTHER_TREK_ID, TREK_ID] },
      ],
    });
  });

  it("ignores a website that doesn't exist, and none ticked is none", () => {
    expect(readReviewWebsites(data([["websites", "nowhere"]]), ["ttn"])).toEqual({ ok: true, placements: [] });
  });

  it("refuses a trek that isn't an id", () => {
    const result = readReviewWebsites(data([["websites", "ttn"], [trekFieldOf("ttn"), "x"]]), ["ttn"]);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.fieldErrors)).toEqual([trekFieldOf("ttn")]);
  });
});

describe("readLoadedPlacements", () => {
  const formWith = (value?: string) => {
    const formData = new FormData();
    if (value !== undefined) formData.set(LOADED_WEBSITES_FIELD, value);
    return formData;
  };

  it("reads where the review showed when the form was opened, treks in order", () => {
    const loaded = [{ siteId: "ttn", trekIds: [TREK_ID, OTHER_TREK_ID] }, { siteId: "langtang", trekIds: [] }];
    expect(readLoadedPlacements(formWith(JSON.stringify(loaded)))).toEqual(loaded);
  });

  it("gives null for a missing, broken or wrongly shaped field", () => {
    expect(readLoadedPlacements(formWith())).toBeNull();
    expect(readLoadedPlacements(formWith("{not json"))).toBeNull();
    expect(readLoadedPlacements(formWith(JSON.stringify([{ siteId: "ttn", trekIds: ["nope"] }])))).toBeNull();
  });
});
