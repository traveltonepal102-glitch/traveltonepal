import { describe, expect, it } from "vitest";

import { readReviewVideos, reviewVideosSchema } from "./reviewVideosSchema";

const COVER = "6ed94533-e3ea-4d0c-b3b0-8fea095e1e1e";
const SAVED = "a683cc86-26ed-4f3c-8d96-028c7e4891ca";

const formWith = (rows: Record<string, string>[]) => {
  const formData = new FormData();
  rows.forEach((row) => Object.entries(row).forEach(([name, value]) => formData.append(name, value)));
  return formData;
};

const row = (overrides: Record<string, string> = {}) => ({
  reviewVideoId: "",
  reviewVideoYoutubeId: "dQw4w9WgXcQ",
  reviewVideoCoverId: COVER,
  reviewVideoName: " Sarah ",
  reviewVideoCountry: "Australia",
  reviewVideoQuote: "",
  ...overrides,
});

describe("reviewVideosSchema", () => {
  it("reads the rows in page order and keeps a saved row's id", () => {
    const parsed = reviewVideosSchema.parse(readReviewVideos(formWith([row({ reviewVideoId: SAVED }), row({ reviewVideoName: "Tom" })])));
    expect(parsed).toEqual([
      { id: SAVED, youtubeId: "dQw4w9WgXcQ", coverPhotoId: COVER, name: "Sarah", country: "Australia", quote: "" },
      { id: null, youtubeId: "dQw4w9WgXcQ", coverPhotoId: COVER, name: "Tom", country: "Australia", quote: "" },
    ]);
  });

  it("needs a cover photo and the trekker's name", () => {
    const result = reviewVideosSchema.safeParse(readReviewVideos(formWith([row({ reviewVideoCoverId: "", reviewVideoName: "  " })])));
    expect(result.success).toBe(false);
    expect(result.error?.issues.map((issue) => issue.path.join("."))).toEqual(["0.coverPhotoId", "0.name"]);
  });

  it("refuses a quote longer than the database takes", () => {
    expect(reviewVideosSchema.safeParse(readReviewVideos(formWith([row({ reviewVideoQuote: "x".repeat(201) })]))).success).toBe(false);
  });

  it("reads no rows from a form without the section", () => {
    expect(readReviewVideos(new FormData())).toEqual([]);
  });
});
