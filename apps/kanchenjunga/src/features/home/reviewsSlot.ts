import type { HomeSectionKey, HomeTrek } from "./types";

/**
 * The reviews slot of a trek page (decided 2026-12-03): the trek's video reviews whenever it has some, then the Google
 * reviews only when the trek doesn't hide them ("reviews" in its hidden shared sections) and there are some.
 */
export const showsGoogleReviews = (trek: Pick<HomeTrek, "showsGoogleReviews"> | null, reviews: readonly unknown[]) =>
  Boolean(trek?.showsGoogleReviews) && reviews.length > 0;

type ReviewsSlot = { hasGoogleReviews: boolean; videoCount: number };

/** The trek's sections as the page shows them: the reviews slot only while it holds Google reviews or video reviews. */
export const shownSections = (sections: readonly HomeSectionKey[], { hasGoogleReviews, videoCount }: ReviewsSlot): HomeSectionKey[] =>
  sections.filter((section) => section !== "reviews" || hasGoogleReviews || videoCount > 0);

/** Where the menu's "Reviews" jumps: the video reviews at the top of the slot when there are some, else the Google reviews. */
export const reviewsAnchor = (videoCount: number) => (videoCount > 0 ? "video-reviews" : "reviews");
