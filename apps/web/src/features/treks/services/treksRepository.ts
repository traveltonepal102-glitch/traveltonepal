import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl } from "@/env";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, WEBSITE_LOCALE } from "@/lib/cacheTags";
import { createWebsiteClient } from "@/lib/supabase/server";

import { toTrekSummaries } from "../trekRows";
import type { TrekSummary } from "../types";

/** Every published trek, popular first, then A–Z. Throws when the database can't be read (a failed refresh keeps the last good page). */
export const listTreks = async (): Promise<TrekSummary[]> => {
  "use cache: remote";
  cacheTag(CACHE_TAGS.treks);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createWebsiteClient().from("web_treks").select("*").eq("locale", WEBSITE_LOCALE);
  if (error) throw new Error(`Could not load treks: ${error.message}`);
  return toTrekSummaries(data, photosPublicBaseUrl);
};

/** The day each trek was last saved, by slug, for the sitemap: every trek save refreshes it, unlike the list above. */
export const listTrekSaveTimes = async (): Promise<Record<string, string>> => {
  "use cache: remote";
  cacheTag(CACHE_TAGS.treks, CACHE_TAGS.trekDates);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createWebsiteClient().from("web_treks").select("slug, updated_at").eq("locale", WEBSITE_LOCALE);
  if (error) throw new Error(`Could not load when the treks were saved: ${error.message}`);
  return Object.fromEntries(data.map((row) => [row.slug, row.updated_at]));
};
