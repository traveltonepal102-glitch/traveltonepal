import { describe, expect, it } from "vitest";

import { hasGoogleReviews, reviewsAnchorOf } from "./reviewsPlace";
import type { HomeReview } from "./types";

const review: HomeReview = { id: "r1", source: "google", name: "Anna", when: "", rating: 5, text: "Great", url: "https://g.co", business: null };

describe("reviewsPlace", () => {
  it("shows the Google reviews only when the trek doesn't hide them and there are some", () => {
    expect(hasGoogleReviews({ showsGoogleReviews: true }, [review])).toBe(true);
    expect(hasGoogleReviews({ showsGoogleReviews: false }, [review])).toBe(false);
    expect(hasGoogleReviews({ showsGoogleReviews: true }, [])).toBe(false);
  });

  it("points the menu at the Google reviews, else the video reviews, else nowhere", () => {
    expect(reviewsAnchorOf({ showsGoogleReviews: true }, [review], 2)).toBe("reviews");
    expect(reviewsAnchorOf({ showsGoogleReviews: false }, [review], 2)).toBe("video-reviews");
    expect(reviewsAnchorOf({ showsGoogleReviews: true }, [], 1)).toBe("video-reviews");
    expect(reviewsAnchorOf({ showsGoogleReviews: false }, [review], 0)).toBeNull();
  });
});
