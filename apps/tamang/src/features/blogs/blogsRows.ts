import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { WebTravelGuideRow } from "@ttn/site-data/database.types";
import { coverImage } from "@ttn/site-data/images";
import { byGuideListOrder } from "@ttn/site-data/listOrder";
import { firstText } from "@ttn/site-data/rowText";

import { formatDay } from "@/lib/format";
import { guideTopicLabel, minReadLabel } from "@/lib/i18n/sharedWords";
import { pagePath } from "@/lib/routes";

import type { BlogListItem } from "./types";

/** How many guides "New here? Start with these" lists. */
export const START_HERE_COUNT = 3;

/** One guide's card in the list: its own words, and the topic and date line in the page's `language`. */
const toBlogListItem = (row: WebTravelGuideRow, photosBaseUrl: string, language: SiteLanguage): BlogListItem => ({
  slug: row.slug,
  href: pagePath(row.slug, row.locale),
  mainSlug: row.main_slug,
  language: row.locale,
  title: row.title,
  text: firstText(row.card_text) ?? "",
  topic: row.topic,
  tag: guideTopicLabel(row.topic, language),
  meta: `${formatDay(row.published_on, language)} · ${minReadLabel(row.read_minutes, language)}`,
  image: coverImage(row, photosBaseUrl, row.title, row.cover_alt),
  isFeatured: row.is_featured,
  regionSlugs: row.region_slugs,
  authorName: row.author_name,
  readMinutes: row.read_minutes,
  startHerePosition: row.start_here_position,
});

/**
 * Every guide, for a page in `language`: the ones pinned in the admin's "Order on the website" first, in that order,
 * then the newest (the same day: A–Z, so the order never changes between builds).
 */
export const toBlogListItems = (rows: readonly WebTravelGuideRow[], photosBaseUrl: string, language: SiteLanguage): BlogListItem[] =>
  rows
    .toSorted(byGuideListOrder)
    .map((row) => toBlogListItem(row, photosBaseUrl, language));

/**
 * "New here? Start with these": the guides given a place in the admin ("Start here", 1–6), in that order; without any,
 * the featured guide and then the newest.
 */
export const pickStartHere = (guides: readonly BlogListItem[], count = START_HERE_COUNT): BlogListItem[] => {
  const placed = guides.filter((guide) => guide.startHerePosition !== null).toSorted((a, b) => (a.startHerePosition ?? 0) - (b.startHerePosition ?? 0));
  if (placed.length > 0) return placed.slice(0, count);
  return guides.toSorted((a, b) => Number(b.isFeatured) - Number(a.isFeatured)).slice(0, count);
};

/** The guide shown large at the top: the one marked "featured" in the admin, else the newest. */
export const pickFeatured = (guides: readonly BlogListItem[]) => guides.find((guide) => guide.isFeatured) ?? guides[0];

/** "SK" from "Sandip Kshetri": the round badge beside a name when there is no photo. */
export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
