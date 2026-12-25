import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { TREK_OUTLINE_COLUMNS, trekCacheTag } from "@ttn/config/websiteCache";
import { toTrekOutline } from "@ttn/site-data/trekOutline";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl, trekFilesPublicBaseUrl } from "@/env";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { pickLanguage, readLanguagesFor } from "@/lib/i18n/inLanguage";

import { toHomeAdventures } from "../homeCompanyRows";
import { toAllGuides, toHomeReviews, toLatestGuides } from "../homeRows";
import { toHomeTrek } from "../homeTrekRows";
import { check, readTrekRows } from "./trekRowsRepository";

/*
 * The parts Home is made of, each cached on its own under only the tags whose saves change it (decided 2026-12-22):
 * every page's header and footer use some of them, so one cached read of everything made any save rebuild every page
 * from ten database reads. Now a save reads again only the part it changed, and a page reads only the parts it shows.
 * The website's rows only: the client says which website is asking. Each throws when the database can't be read.
 */

/** The website's row: its main trek (Sites, Region home) and whether it is live (Sites, which refreshes every tag). */
export const readSiteRow = async () => {
  "use cache";
  cacheTag(CACHE_TAGS.pages, CACHE_TAGS.treks, CACHE_TAGS.settings);
  cacheLife(DATABASE_CACHE_LIFE);
  const site = await createDatabaseClient().from("web_site").select("*").single();
  return check(site, "the website");
};

/** Every trek's summary in `language`, or in the main language where it isn't translated yet. */
export const readTrekSummaries = async (language: SiteLanguage) => {
  "use cache";
  cacheTag(CACHE_TAGS.treks);
  cacheLife(DATABASE_CACHE_LIFE);
  const treks = await createDatabaseClient().from("web_treks").select("*").in("locale", readLanguagesFor(language));
  return pickLanguage(check(treks, "the treks"), language, (row) => row.main_slug);
};

/** Home's and About's rows in `language` (About gives Home its company section); throws when Home has none. */
export const readHomePageRows = async (language: SiteLanguage) => {
  "use cache";
  cacheTag(CACHE_TAGS.pages);
  cacheLife(DATABASE_CACHE_LIFE);
  const pages = await createDatabaseClient().from("web_site_pages").select("*").in("slug", ["home", "about"]).in("locale", readLanguagesFor(language));
  const rows = pickLanguage(check(pages, "the home page"), language, (row) => row.slug);
  const pageRow = rows.find((row) => row.slug === "home");
  if (!pageRow) throw new Error("Could not load the home page: nothing found");
  return { pageRow, aboutRow: rows.find((row) => row.slug === "about") ?? null };
};

/** Every published blog (its authors come from Trekking guides) and the newest ten, for the menu. */
export const readGuides = async (language: SiteLanguage) => {
  "use cache";
  cacheTag(CACHE_TAGS.travelGuides, CACHE_TAGS.trekkingGuides);
  cacheLife(DATABASE_CACHE_LIFE);
  const guides = await createDatabaseClient().from("web_travel_guides").select("*").in("locale", readLanguagesFor(language));
  const rows = pickLanguage(check(guides, "the travel guides"), language, (row) => row.main_slug);
  return { allGuides: toAllGuides(rows, photosPublicBaseUrl, language), latestGuides: toLatestGuides(rows, photosPublicBaseUrl, language) };
};

/** The reviews the admin chose to show; they name their treks. Their ages are counted when the read is cached. */
export const readReviews = async (language: SiteLanguage) => {
  "use cache";
  cacheTag(CACHE_TAGS.reviews, CACHE_TAGS.treks);
  cacheLife(DATABASE_CACHE_LIFE);
  const reviews = await createDatabaseClient().from("web_reviews").select("*");
  return toHomeReviews(check(reviews, "the reviews"), photosPublicBaseUrl, new Date(), language);
};

/** Home's custom adventures: the section's words and its cards. */
export const readAdventures = async (language: SiteLanguage) => {
  "use cache";
  cacheTag(CACHE_TAGS.adventures);
  cacheLife(DATABASE_CACHE_LIFE);
  const client = createDatabaseClient();
  const [adventures, section] = await Promise.all([client.from("web_adventures").select("*"), client.from("web_adventure_section").select("*").maybeSingle()]);
  if (section.error) throw new Error(`Could not load the adventures' words: ${section.error.message}`);
  return toHomeAdventures(section.data, check(adventures, "the adventures"), photosPublicBaseUrl, language);
};

/**
 * The main trek as Home shows it (null when it has no page in reach), and the blogs it picked. web_site names it by
 * its main slug; its page in this language is at its address here. Its page names its blogs and its trekking guides.
 */
export const readHomeTrek = async (language: SiteLanguage) => {
  "use cache";
  cacheTag(CACHE_TAGS.treks, CACHE_TAGS.travelGuides, CACHE_TAGS.trekkingGuides);
  cacheLife(DATABASE_CACHE_LIFE);
  const [{ home_trek_slug: homeSlug }, summaries] = await Promise.all([readSiteRow(), readTrekSummaries(language)]);
  const summary = summaries.find((row) => row.main_slug === homeSlug);
  if (!homeSlug || !summary) return { trek: null, guideSlugs: [], updatedAt: undefined };
  // Its own saves refresh it too, by its own tag.
  cacheTag(trekCacheTag(summary.main_slug));
  const { page, photos, guides, updatedAt } = await readTrekRows(summary.slug, summary.locale);
  if (!page) return { trek: null, guideSlugs: [], updatedAt: undefined };
  return { trek: toHomeTrek({ summary, page, photos, guides }, photosPublicBaseUrl, trekFilesPublicBaseUrl, language), guideSlugs: page.guide_slugs, updatedAt };
};

/**
 * What the footer links to on the main trek's page, or null while it has none. Read apart from the whole trek, which
 * every page would otherwise wait for and be rebuilt with: the admin refreshes it only when the trek's parts change.
 */
export const readHomeTrekOutline = async (language: SiteLanguage) => {
  "use cache";
  cacheTag(CACHE_TAGS.treks, CACHE_TAGS.trekOutline);
  cacheLife(DATABASE_CACHE_LIFE);
  const [{ home_trek_slug: homeSlug }, summaries] = await Promise.all([readSiteRow(), readTrekSummaries(language)]);
  const summary = summaries.find((row) => row.main_slug === homeSlug);
  if (!homeSlug || !summary) return null;
  const { data, error } = await createDatabaseClient().from("web_trek_pages").select(TREK_OUTLINE_COLUMNS).eq("slug", summary.slug).eq("locale", summary.locale).maybeSingle();
  if (error) throw new Error(`Could not load the parts of "${summary.slug}": ${error.message}`);
  return data && toTrekOutline(data);
};
