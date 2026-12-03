import type { HomeReview, HomeTrek } from "./types";

/** The Google reviews show on the trek's page: the trek doesn't hide them and the website has some. */
export const hasGoogleReviews = (trek: Pick<HomeTrek, "showsGoogleReviews">, reviews: readonly unknown[]) => trek.showsGoogleReviews && reviews.length > 0;

/**
 * Where the reviews' place in the trek's order points (its menu link): the Google reviews when they show, else the
 * video reviews (they show whenever the trek has some), else nowhere, and the menu leaves it out.
 */
export const reviewsAnchorOf = (trek: Pick<HomeTrek, "showsGoogleReviews">, reviews: readonly HomeReview[], videoCount: number): "reviews" | "video-reviews" | null => {
  if (hasGoogleReviews(trek, reviews)) return "reviews";
  return videoCount > 0 ? "video-reviews" : null;
};
