import { readReviewSettings } from "@ttn/site-data/reviewSettings";
import { describe, expect, it } from "vitest";

import type { WebReviewRow } from "@/lib/supabase/database.types";

import { reviewMeta, reviewsForTrek, toPublishedReviews, toRatingSummary } from "./reviewRows";

const PHOTOS = "https://photos.example.com";
const NOW = new Date("2026-10-28T09:00:00Z");

const row = (overrides: Partial<WebReviewRow> = {}): WebReviewRow => ({
  id: "r1",
  trek_names: {},
  source: "google",
  url: "https://maps.app.goo.gl/review1",
  reviewer_name: " Anna Schmidt ",
  reviewer_country: "",
  rating: 5,
  title: "",
  quote: " Best trek of our lives. ",
  reviewed_on: "2026-10-01",
  trek_slug: "langtang-valley",
  trek_name: "Langtang Valley Trek",
  photo_id: null,
  photo_variant_widths: null,
  photo_placeholder: null,
  ...overrides,
});

const SETTINGS_ROW = {
  style: "site",
  profile_source: "google",
  profile_name: "Travel To Nepal",
  profile_url: "https://g.page/traveltonepal",
  profile_rating: 4.9,
  profile_review_count: 37,
} as const;

describe("toPublishedReviews", () => {
  it("shows a review word for word, leaving out what the review site doesn't give", () => {
    const [review] = toPublishedReviews([row()], PHOTOS, NOW);
    expect(review).toEqual({
      id: "r1",
      trekSlugs: ["langtang-valley"],
      title: undefined,
      rating: 5,
      quote: "Best trek of our lives.",
      name: "Anna Schmidt",
      country: "",
      trekName: "Langtang Valley Trek",
      source: "Google",
      url: "https://maps.app.goo.gl/review1",
      age: "3 weeks ago",
      photo: undefined,
      photos: [],
      business: null,
    });
  });

  it("gives the photos posted with the review in order, leaving out a broken one", () => {
    const photo = (id: string) => ({ cover_id: id, cover_width: 1200, cover_height: 900, cover_variant_widths: [400, 800], cover_file_name: `langtang-${id}`, cover_placeholder: "", cover_place: "Langtang", cover_alt_text: "", cover_caption: "" });
    const [review] = toPublishedReviews([row({ photos: [photo("b"), { cover_id: "broken" }, photo("a")] })], PHOTOS, NOW);
    expect(review?.photos.map((item) => item.src)).toEqual([`${PHOTOS}/b`, `${PHOTOS}/a`]);
  });

  it("gives the reviewer's photo when one is picked", () => {
    const [review] = toPublishedReviews([row({ photo_id: "p1", photo_variant_widths: [400, 800] })], PHOTOS, NOW);
    expect(review?.photo).toMatchObject({ src: `${PHOTOS}/p1`, variantWidths: [400, 800] });
  });

  it("puts the newest review first", () => {
    const reviews = toPublishedReviews([row({ id: "old", reviewed_on: "2026-01-05" }), row({ id: "new", reviewed_on: "2026-09-30" })], PHOTOS, NOW);
    expect(reviews.map((review) => review.id)).toEqual(["new", "old"]);
  });

  it("names the business of a review that isn't the website's own (reviews are shared)", () => {
    const own = row({ id: "own", profile_name: "Travel To Nepal", is_own_profile: true });
    const other = row({ id: "other", profile_name: "Trek Langtang Private Limited", is_own_profile: false });
    const reviews = toPublishedReviews([own, other, row({ id: "old view" })], PHOTOS, NOW);
    expect(reviews.map((review) => review.business)).toEqual([null, "Trek Langtang Private Limited", null]);
  });
});

describe("toRatingSummary", () => {
  it("is the website's own review page's rating", () => {
    expect(toRatingSummary(readReviewSettings([SETTINGS_ROW]))).toEqual({ rating: 4.9, count: 37, source: "Google", url: "https://g.page/traveltonepal" });
  });

  it("is none without a rating typed, or without an own review page", () => {
    expect(toRatingSummary(readReviewSettings([{ ...SETTINGS_ROW, profile_rating: null, profile_review_count: null }]))).toBeNull();
    expect(toRatingSummary(readReviewSettings([]))).toBeNull();
  });
});

describe("reviewsForTrek and reviewMeta", () => {
  it("keeps one trek's reviews; a company review has no trek", () => {
    const reviews = toPublishedReviews([row(), row({ id: "company", trek_slug: null, trek_name: null })], PHOTOS, NOW);
    expect(reviewsForTrek(reviews, "langtang-valley").map((review) => review.id)).toEqual(["r1"]);
    expect(reviews[1]?.trekSlugs).toEqual([]);
  });

  it("shows a review on every trek page picked for it, naming its first trek only on that trek's page", () => {
    const reviews = toPublishedReviews([row({ trek_slugs: ["langtang-valley", "gosaikunda"] })], PHOTOS, NOW);
    expect(reviewsForTrek(reviews, "langtang-valley")[0]?.trekName).toBe("Langtang Valley Trek");
    expect(reviewsForTrek(reviews, "gosaikunda").map((review) => [review.id, review.trekName])).toEqual([["r1", undefined]]);
    expect(reviewsForTrek(reviews, "tamang-heritage")).toEqual([]);
  });

  it("writes the line under the name without empty parts", () => {
    expect(reviewMeta({ country: "Germany", trekName: "Langtang Valley Trek" })).toBe("Germany · Langtang Valley Trek");
    expect(reviewMeta({ country: "", trekName: "Langtang Valley Trek" })).toBe("Langtang Valley Trek");
    expect(reviewMeta({ country: "", trekName: undefined })).toBe("");
  });
});
