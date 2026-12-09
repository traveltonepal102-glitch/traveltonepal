import { DEFAULT_REVIEW_SETTINGS, ownReviewRating, readReviewSettings } from "@ttn/site-data/reviewSettings";
import { describe, expect, it } from "vitest";

const ROW = {
  style: "google",
  profile_source: "google",
  profile_name: "Trek Langtang Private Limited",
  profile_url: "https://www.google.com/maps/place/Trek+Langtang",
  profile_rating: 5,
  profile_review_count: 10,
} as const;

/** The shared reader of web_review_settings (@ttn/site-data/reviewSettings), checked here as the packages have no tests of their own. */
describe("readReviewSettings", () => {
  it("reads the look and the website's own review page with its rating", () => {
    const settings = readReviewSettings([ROW]);
    expect(settings).toEqual({ style: "google", profile: { source: "google", name: ROW.profile_name, url: ROW.profile_url, rating: { value: 5, count: 10 } } });
    expect(ownReviewRating(settings)).toEqual({ rating: 5, count: 10, profileUrl: ROW.profile_url, source: "google" });
  });

  it("is the website's own look without a row, and no page without a secure link", () => {
    expect(readReviewSettings([])).toBe(DEFAULT_REVIEW_SETTINGS);
    expect(readReviewSettings(null)).toBe(DEFAULT_REVIEW_SETTINGS);
    expect(readReviewSettings([{ ...ROW, profile_url: "http://example.com" }]).profile).toBeNull();
  });

  it("has no rating without both numbers, and an unknown look is the website's own", () => {
    const settings = readReviewSettings([{ ...ROW, style: "fancy" as "site", profile_rating: null }]);
    expect(settings.style).toBe("site");
    expect(settings.profile?.rating).toBeNull();
    expect(ownReviewRating(settings)).toBeNull();
  });
});
