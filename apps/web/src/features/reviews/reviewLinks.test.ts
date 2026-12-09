import { readReviewSettings } from "@ttn/site-data/reviewSettings";
import { describe, expect, it } from "vitest";

import { ownReviewLinks } from "./reviewLinks";

const OWN_PAGE = readReviewSettings([
  { style: "google", profile_source: "google", profile_name: "Travel To Nepal", profile_url: "https://share.google/ttn", profile_rating: null, profile_review_count: null },
]);
const LINKS = { writeUrl: "https://g.page/r/ttn/review", profileUrl: "https://g.page/ttn" };

describe("ownReviewLinks", () => {
  it("links to the website's own review page, and to /review while Site settings has a link", () => {
    expect(ownReviewLinks(OWN_PAGE, LINKS)).toEqual({ profileUrl: "https://share.google/ttn", writeHref: "/review" });
    expect(ownReviewLinks(OWN_PAGE, { writeUrl: "", profileUrl: "https://g.page/ttn" }).writeHref).toBe("/review");
    expect(ownReviewLinks(OWN_PAGE, { writeUrl: "", profileUrl: "" }).writeHref).toBeNull();
  });

  it("has no links without an own review page, even with Site settings' links", () => {
    expect(ownReviewLinks(readReviewSettings([]), LINKS)).toEqual({ profileUrl: null, writeHref: null });
  });
});
