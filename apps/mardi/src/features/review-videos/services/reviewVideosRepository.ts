import "server-only";
import type { WebTrekReviewVideoRow } from "@ttn/site-data/database.types";
import { trekReviewVideos } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl } from "@/env";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";

/**
 * Every video review of the website's published treks (web_trek_review_videos), read once and cached; saved with the
 * trek, so the treks tag refreshes it. The words are the trekkers' own, the same in every language. Throws when the
 * database can't be read (a failed refresh keeps the last good page).
 */
const getReviewVideoRows = async (): Promise<WebTrekReviewVideoRow[]> => {
  "use cache";
  cacheTag(CACHE_TAGS.treks);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createDatabaseClient().from("web_trek_review_videos").select("*");
  if (error) throw new Error(`Could not load the video reviews: ${error.message}`);
  return data;
};

/** One trek's video reviews in its page order, found by the trek's main slug (rows refer to treks by it). */
export const getTrekReviewVideos = async (trekMainSlug: string): Promise<ReviewVideo[]> => {
  const [rows, language] = await Promise.all([getReviewVideoRows(), currentLanguage()]);
  return trekReviewVideos(rows, trekMainSlug, photosPublicBaseUrl, language);
};
