import "server-only";
import { trekCacheTag } from "@ttn/config/websiteCache";
import { toPageDates } from "@ttn/site-data/pageDates";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl, trekFilesPublicBaseUrl } from "@/env";
import { listRegionCards } from "@/features/regions/services/regionsRepository";
import { listTreks } from "@/features/treks/services/treksRepository";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, WEBSITE_LOCALE } from "@/lib/cacheTags";
import { createWebsiteClient } from "@/lib/supabase/server";

import { toTrekDetail } from "../trekPageRows";
import type { TrekDetail } from "../types";

/**
 * The reads below are cached per trek and throw when the database can't be read: a failed refresh then keeps the
 * last good page, rather than caching an empty one. They are the heaviest reads with a guide's page (decided 2026-12-25):
 * "trekPages", not "treks", so another trek's new price doesn't read them again, and "remote" so all of the website's
 * servers on Vercel share them (the plain cache is each server's own and starts empty).
 */
const readPageRow = async (slug: string) => {
  "use cache: remote";
  // Its own saves refresh it by its own tag; similar treks are the published ones, so a trek going on or off changes it.
  cacheTag(CACHE_TAGS.trekPages, trekCacheTag(slug));
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createWebsiteClient()
    .from("web_trek_pages")
    .select("*")
    .eq("slug", slug)
    .eq("locale", WEBSITE_LOCALE)
    .maybeSingle();
  if (error) throw new Error(`Could not load the trek page "${slug}": ${error.message}`);
  return data;
};

const readPhotoRows = async (slug: string) => {
  "use cache: remote";
  cacheTag(CACHE_TAGS.trekPages, trekCacheTag(slug));
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createWebsiteClient().from("web_trek_photos").select("*").eq("trek_slug", slug);
  if (error) throw new Error(`Could not load the photos of "${slug}": ${error.message}`);
  return data;
};

const readGuideRows = async (slug: string) => {
  "use cache: remote";
  // A trek save changes who leads it; a guide save, their card.
  cacheTag(CACHE_TAGS.trekPages, CACHE_TAGS.trekkingGuides, trekCacheTag(slug));
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createWebsiteClient()
    .from("web_trek_guides")
    .select("*")
    .eq("trek_slug", slug)
    .eq("locale", WEBSITE_LOCALE);
  if (error) throw new Error(`Could not load the guides of "${slug}": ${error.message}`);
  return data;
};

/** When the trek was last saved: the treks' cached list keeps an older day, as a save doesn't always refresh it. */
const readSavedAt = async (slug: string) => {
  "use cache: remote";
  cacheTag(CACHE_TAGS.trekPages, trekCacheTag(slug));
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createWebsiteClient().from("web_treks").select("updated_at").eq("slug", slug).eq("locale", WEBSITE_LOCALE).maybeSingle();
  if (error) throw new Error(`Could not load when "${slug}" was saved: ${error.message}`);
  return data?.updated_at;
};

/** The published treks that have their own page (prerendered at build time). */
export const listTrekPageSlugs = async (): Promise<string[]> => (await listTreks()).flatMap((trek) => (trek.hasPage ? trek.slug : []));

/**
 * A trek's page, or undefined when it has none. The address comes from the visitor, so it is first looked up
 * among the published treks (one cached read): an unknown address reads nothing more.
 */
export const getTrekDetail = async (slug: string): Promise<TrekDetail | undefined> => {
  const treks = await listTreks();
  const summary = treks.find((trek) => trek.slug === slug);
  if (!summary?.hasPage) return undefined;

  // The region cards only for a trek across several regions ("Regions on this route"; a cached read).
  const [page, photos, guides, savedAt, regions] = await Promise.all([
    readPageRow(slug),
    readPhotoRows(slug),
    readGuideRows(slug),
    readSavedAt(slug),
    summary.route.length > 1 ? listRegionCards() : [],
  ]);
  if (!page) return undefined;
  const dates = summary.dates && savedAt ? toPageDates(summary.dates.published, savedAt) : summary.dates;
  return toTrekDetail({ summary: { ...summary, dates }, page, photos, guides, treks, regions }, photosPublicBaseUrl, trekFilesPublicBaseUrl);
};
