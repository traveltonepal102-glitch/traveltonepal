import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import type { WebsiteCacheTag } from "@ttn/config/websiteCache";

import type { PhotoUse, PhotoUseKind } from "../types";

/** The website's cached reads that show a photo used this way: the tags its editor's own save refreshes. */
const TAGS_OF_USE: Record<PhotoUseKind, readonly WebsiteCacheTag[]> = {
  // Trek pages and cards, their video review covers (web_trek_review_videos is under "treks" too).
  trek: [WEBSITE_CACHE_TAGS.treks],
  region: [WEBSITE_CACHE_TAGS.regions],
  guide: [WEBSITE_CACHE_TAGS.travelGuides],
  page: [WEBSITE_CACHE_TAGS.pages],
  adventure: [WEBSITE_CACHE_TAGS.adventures],
  // An author shows on their guides and, as the founder, on About (as saveAuthor refreshes).
  author: [WEBSITE_CACHE_TAGS.travelGuides, WEBSITE_CACHE_TAGS.pages],
  trekking_guide: [WEBSITE_CACHE_TAGS.trekkingGuides],
  review: [WEBSITE_CACHE_TAGS.reviews],
  settings: [WEBSITE_CACHE_TAGS.settings],
};

/**
 * The tags to refresh after a photo's alt text, caption or place changed: only those of the places that use it
 * (decided 2026-12-22: refreshing every tag rebuilt every page of the website for each photo's text), none when
 * nothing uses it yet.
 */
export const photoRefreshTags = (uses: readonly Pick<PhotoUse, "kind">[]): WebsiteCacheTag[] => [...new Set(uses.flatMap((use) => TAGS_OF_USE[use.kind]))];
