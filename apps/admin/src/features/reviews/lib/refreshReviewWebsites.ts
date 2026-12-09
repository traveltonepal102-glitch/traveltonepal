import "server-only";

import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";

import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";

import type { ReviewPlacement } from "../types";

/** After a review changed: every website that showed it or shows it now reads its reviews again (each once). */
export const refreshReviewWebsites = (placements: readonly Pick<ReviewPlacement, "siteId">[]) => {
  for (const siteId of new Set(placements.map((item) => item.siteId))) refreshSiteWebsite(siteId, [WEBSITE_CACHE_TAGS.reviews]);
};
