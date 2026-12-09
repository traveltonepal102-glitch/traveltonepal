import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl } from "@/env";
import { CACHE_TAGS, DATABASE_CACHE_LIFE } from "@/lib/cacheTags";
import { createWebsiteClient } from "@/lib/supabase/server";

import { toPublishedReviews } from "../reviewRows";
import type { Review } from "../types";

/**
 * The reviews the admin chose to show, newest first (home and trek pages; the rating is in getReviewSettings).
 * Cached; refreshed when reviews or the trek they are about change. Throws when the database can't be read (a failed
 * refresh keeps the last good page).
 */
export const getPublishedReviews = async (): Promise<readonly Review[]> => {
  "use cache";
  cacheTag(CACHE_TAGS.reviews, CACHE_TAGS.treks);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createWebsiteClient().from("web_reviews").select("*");
  if (error) throw new Error(`Could not load reviews: ${error.message}`);
  // "5 months ago" is worked out here, so it stays true for as long as the page is cached.
  return toPublishedReviews(data, photosPublicBaseUrl, new Date());
};
