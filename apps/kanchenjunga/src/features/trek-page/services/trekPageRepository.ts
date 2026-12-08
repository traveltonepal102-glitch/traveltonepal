import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl, trekFilesPublicBaseUrl } from "@/env";
import { toHomeReviews, toTrekPageGuides } from "@/features/home/homeRows";
import { toHomeTrek } from "@/features/home/homeTrekRows";
import { getHomeData } from "@/features/home/services/homeRepository";
import { check, readTrekRows } from "@/features/home/services/trekRowsRepository";
import { getPageSeoOverrides } from "@/features/site-pages/services/pageSeoOverridesRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pagePath } from "@/lib/routes";

import { toTrekSeo, toTrekTop } from "../trekPageRows";
import type { TrekPageData } from "../types";

/** Today's address of a trek or blog that was renamed, in the page's language (an old address leads on in its own language), or undefined. */
export const findMovedPath = async (slug: string) => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.treks, CACHE_TAGS.travelGuides);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createDatabaseClient()
    .from("web_redirects")
    .select("to_slug")
    .in("kind", ["trek", "guide"])
    .eq("from_slug", slug)
    .eq("locale", language)
    .limit(1);
  if (error) throw new Error(`Could not load redirects: ${error.message}`);
  return data[0] && pagePath(data[0].to_slug, language);
};

/**
 * Everything a trek's own page shows, read once and cached; null when this website has no such page (the main trek's
 * page is the home page). What the website shares with Home comes from its cached read; the reviews are this trek's own.
 */
export const getTrekPage = async (slug: string): Promise<TrekPageData | null> => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.treks, CACHE_TAGS.reviews, CACHE_TAGS.settings);
  cacheLife(DATABASE_CACHE_LIFE);

  // A trek's page in this language exists only at its address here, once its text in the language is published.
  const home = await getHomeData();
  const card = home.otherTreks.find((other) => other.slug === slug && other.language === language);
  if (!card?.hasPage) return null;

  const client = createDatabaseClient();
  const [summary, rows, reviews, { hidden, canonicals }, settings] = await Promise.all([
    client.from("web_treks").select("*").eq("slug", slug).eq("locale", language).single(),
    readTrekRows(slug, language),
    // Reviews name their trek by its main slug.
    client.from("web_reviews").select("*").eq("trek_slug", card.mainSlug),
    getPageSeoOverrides(),
    getSiteSettings(language),
  ]);
  const summaryRow = check(summary, "the trek");
  if (!rows.page) return null;

  return {
    language,
    top: toTrekTop(summaryRow, rows.page, language),
    trek: toHomeTrek({ summary: summaryRow, page: rows.page, photos: rows.photos, guides: rows.guides }, photosPublicBaseUrl, trekFilesPublicBaseUrl, language),
    card,
    others: [...(home.trekCard ? [home.trekCard] : []), ...home.otherTreks.filter((other) => other.slug !== slug)],
    reviews: toHomeReviews(check(reviews, "the trek's reviews"), photosPublicBaseUrl, new Date(), language),
    rating: home.rating,
    company: home.company,
    adventures: home.adventures,
    guides: toTrekPageGuides(home.allGuides, rows.page.guide_slugs),
    seo: toTrekSeo(summaryRow, rows.page, photosPublicBaseUrl, home.seo.isLive, settings.shareImageBase),
    isHidden: hidden.has(pagePath(slug, language)),
    canonicalPath: canonicals.get(pagePath(slug, language)),
  };
};
