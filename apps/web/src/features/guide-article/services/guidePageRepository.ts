import "server-only";
import { guideCacheTag, trekCacheTag } from "@ttn/config/websiteCache";
import { trekSlugsWithDays } from "@ttn/site-data/guidePageJson";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl, trekFilesPublicBaseUrl } from "@/env";
import { listTravelGuides } from "@/features/guides/services/guidesRepository";
import { listTreks } from "@/features/treks/services/treksRepository";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, WEBSITE_LOCALE } from "@/lib/cacheTags";
import { createWebsiteClient } from "@/lib/supabase/server";

import { toGuideArticle } from "../guidePageRows";
import type { GuideArticle } from "../types";

/** Cached per guide and shared by the website's servers, as a trek's page (trekPageRepository); throws when the database can't be read (a failed refresh then keeps the last good page). */
const readPageRow = async (slug: string) => {
  "use cache: remote";
  // Its trek cards are published treks, and its guides' cards come from Trekking guides; its own saves come by its own tag.
  cacheTag(CACHE_TAGS.guidePages, CACHE_TAGS.trekPages, CACHE_TAGS.trekkingGuides, guideCacheTag(slug));
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createWebsiteClient()
    .from("web_travel_guide_pages")
    .select("*")
    .eq("slug", slug)
    .eq("locale", WEBSITE_LOCALE)
    .maybeSingle();
  if (error) throw new Error(`Could not load the travel guide "${slug}": ${error.message}`);
  // A trek's save refreshes the guides that show its itinerary days.
  const trekSlugs = trekSlugsWithDays(data?.sections);
  if (trekSlugs.length > 0) cacheTag(...trekSlugs.map(trekCacheTag));
  return data;
};

/** The main site's published travel guides (prerendered at build time). */
export const listGuidePageSlugs = async (): Promise<string[]> => (await listTravelGuides()).map((guide) => guide.slug);

/**
 * A travel guide's page, or undefined when there is none. The address comes from the visitor, so it is first looked
 * up among the main site's published guides (one cached read): an unknown address reads nothing more.
 */
export const getGuideArticle = async (slug: string): Promise<GuideArticle | undefined> => {
  if (!(await listGuidePageSlugs()).includes(slug)) return undefined;
  const [page, treks] = await Promise.all([readPageRow(slug), listTreks()]);
  return page ? toGuideArticle({ page, treks }, photosPublicBaseUrl, trekFilesPublicBaseUrl) : undefined;
};
