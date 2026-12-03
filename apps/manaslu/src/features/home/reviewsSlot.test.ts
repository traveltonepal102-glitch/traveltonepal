import { describe, expect, it } from "vitest";

import { reviewsAnchor, showsGoogleReviews, shownSections } from "./reviewsSlot";
import type { HomeSectionKey } from "./types";

const sections: HomeSectionKey[] = ["intro", "reviews", "faq"];

describe("the reviews slot", () => {
  it("shows the Google reviews only when the trek doesn't hide them and there are some", () => {
    expect(showsGoogleReviews({ showsGoogleReviews: true }, [{}])).toBe(true);
    expect(showsGoogleReviews({ showsGoogleReviews: false }, [{}])).toBe(false);
    expect(showsGoogleReviews({ showsGoogleReviews: true }, [])).toBe(false);
    expect(showsGoogleReviews(null, [{}])).toBe(false);
  });

  it("keeps the slot while it has Google reviews or videos, and leaves it out when empty", () => {
    expect(shownSections(sections, { hasGoogleReviews: false, videoCount: 2 })).toEqual(sections);
    expect(shownSections(sections, { hasGoogleReviews: true, videoCount: 0 })).toEqual(sections);
    expect(shownSections(sections, { hasGoogleReviews: false, videoCount: 0 })).toEqual(["intro", "faq"]);
  });

  it("jumps to the videos when there are some, else to the Google reviews", () => {
    expect(reviewsAnchor(1)).toBe("video-reviews");
    expect(reviewsAnchor(0)).toBe("reviews");
  });
});
