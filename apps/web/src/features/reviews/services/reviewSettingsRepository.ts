import "server-only";
import { readReviewSettings } from "@ttn/site-data/reviewSettings";
import type { SiteReviewSettings } from "@ttn/site-data/reviewSettings";
import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS, DATABASE_CACHE_LIFE } from "@/lib/cacheTags";
import { createWebsiteClient } from "@/lib/supabase/server";

/**
 * How this website shows its reviews (admin › Reviews, 2026-12-09): Google's look or its own, and its own review page
 * with the rating typed from it. Throws when the database can't be read.
 */
export const getReviewSettings = async (): Promise<SiteReviewSettings> => {
  "use cache";
  cacheTag(CACHE_TAGS.reviews);
  cacheLife(DATABASE_CACHE_LIFE);
  const { data, error } = await createWebsiteClient().from("web_review_settings").select("*");
  if (error) throw new Error(`Could not load the review settings: ${error.message}`);
  return readReviewSettings(data);
};
