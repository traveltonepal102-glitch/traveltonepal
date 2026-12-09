import { describe, expect, it } from "vitest";

import { EMPTY_REVIEW_VALUES } from "../constants";
import type { Review } from "../types";
import { COMPANY_FILTER, NO_REVIEW_FILTERS, filterReviews, reviewTopic } from "./reviewFilters";

const TREK_ID = "11111111-1111-4111-8111-111111111111";
const OTHER_TREK_ID = "22222222-2222-4222-8222-222222222222";
const HERE = "langtang";

const review = (id: string, overrides: Partial<Review> = {}): Review => ({
  ...EMPTY_REVIEW_VALUES,
  id,
  source: "google",
  updatedAt: "2026-10-27T00:00:00Z",
  addedOn: HERE,
  photo: null,
  photos: [],
  websites: [{ siteId: HERE, trekIds: [] }],
  url: `https://maps.app.goo.gl/${id}`,
  reviewerName: "Anna",
  quote: "Great guide and teahouses.",
  reviewedOn: "2026-10-01",
  ...overrides,
});

const REVIEWS = [
  review("a", { websites: [{ siteId: HERE, trekIds: [OTHER_TREK_ID, TREK_ID] }, { siteId: "ttn", trekIds: [] }] }),
  review("b", { websites: [{ siteId: "ttn", trekIds: [] }], reviewerName: "Ben", quote: "Lovely food." }),
  review("c"),
];

const ids = (reviews: Review[]) => reviews.map((item) => item.id);

describe("filterReviews", () => {
  it("starts with the reviews this website shows", () => {
    expect(ids(filterReviews(REVIEWS, NO_REVIEW_FILTERS, HERE))).toEqual(["a", "c"]);
  });

  it("lists every review, or the ones this website doesn't show", () => {
    expect(ids(filterReviews(REVIEWS, { ...NO_REVIEW_FILTERS, website: "" }, HERE))).toEqual(["a", "b", "c"]);
    expect(ids(filterReviews(REVIEWS, { ...NO_REVIEW_FILTERS, website: "elsewhere" }, HERE))).toEqual(["b"]);
  });

  it("filters by this website's trek, or about the company here", () => {
    expect(ids(filterReviews(REVIEWS, { ...NO_REVIEW_FILTERS, trek: TREK_ID }, HERE))).toEqual(["a"]);
    expect(ids(filterReviews(REVIEWS, { ...NO_REVIEW_FILTERS, trek: OTHER_TREK_ID }, HERE))).toEqual(["a"]);
    expect(ids(filterReviews(REVIEWS, { ...NO_REVIEW_FILTERS, website: "", trek: COMPANY_FILTER }, HERE))).toEqual(["c"]);
    expect(ids(filterReviews(REVIEWS, { ...NO_REVIEW_FILTERS, website: "", trek: COMPANY_FILTER }, "ttn"))).toEqual(["a", "b"]);
  });

  it("searches the name and the text, ignoring case", () => {
    expect(ids(filterReviews(REVIEWS, { ...NO_REVIEW_FILTERS, website: "", query: "  ben " }, HERE))).toEqual(["b"]);
    expect(ids(filterReviews(REVIEWS, { ...NO_REVIEW_FILTERS, website: "", query: "FOOD" }, HERE))).toEqual(["b"]);
  });
});

describe("reviewTopic", () => {
  const treks = [
    { id: TREK_ID, name: "Langtang Valley Trek" },
    { id: OTHER_TREK_ID, name: "Gosaikunda Trek" },
  ];

  it("names the company and this website's treks in order, or says it isn't shown here", () => {
    expect(reviewTopic(REVIEWS[0]!, HERE, treks)).toBe("About the company + Gosaikunda Trek, Langtang Valley Trek");
    expect(reviewTopic(REVIEWS[0]!, "ttn", treks)).toBe("About the company");
    expect(reviewTopic(REVIEWS[1]!, HERE, treks)).toBe("Not on this website");
    expect(reviewTopic(review("d", { websites: [{ siteId: HERE, trekIds: ["gone"] }] }), HERE, treks)).toBe("About the company + A removed trek");
  });
});
