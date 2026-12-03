import "server-only";
import type { WebTrekReviewVideoRow } from "@ttn/site-data/database.types";
import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS, DATABASE_CACHE_LIFE } from "@/lib/cacheTags";
import { createWebsiteClient } from "@/lib/supabase/server";

/**
 * Every video review of the website's published treks (web_trek_review_videos), read once and cached: trek pages
 * pick their own, the home page the ones ticked for it. Saved with the trek (and the home page's list in Reviews),
 * which refresh the treks tag. Throws when the database can't be read (a failed refresh keeps the last good page).
 */
export const getReviewVideoRows = async (): Promise<WebTrekReviewVideoRow[]> => {
  "use cache";
  cacheTag(CACHE_TAGS.treks);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createWebsiteClient().from("web_trek_review_videos").select("*");
  if (error) throw new Error(`Could not load the video reviews: ${error.message}`);
  return data;
};
