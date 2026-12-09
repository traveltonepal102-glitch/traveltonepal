import type { SiteReviewSettings } from "@ttn/site-data/reviewSettings";

import type { SiteSettings } from "@/features/site-settings/types";
import { ROUTES } from "@/lib/routes";

/** Where "See all reviews on Google" and "Write a review" go; null leaves the link out. */
export type ReviewLinks = { profileUrl: string | null; writeHref: string | null };

/**
 * Both links are the website's own review page's, never another business's (reviews are shared since 2026-12-09):
 * without one, neither shows. "Write a review" goes through /review, which needs a link in Site settings.
 */
export const ownReviewLinks = (settings: SiteReviewSettings, googleReviews: SiteSettings["googleReviews"]): ReviewLinks => {
  const profile = settings.profile;
  if (!profile) return { profileUrl: null, writeHref: null };
  return { profileUrl: profile.url, writeHref: googleReviews.writeUrl || googleReviews.profileUrl ? ROUTES.review : null };
};
