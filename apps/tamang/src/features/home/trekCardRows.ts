import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { coverImage } from "@ttn/site-data/images";
import type { WebTrekRow } from "@ttn/site-data/database.types";

import { difficultyLabel } from "@/lib/i18n/sharedWords";
import { pagePath, routesOf } from "@/lib/routes";

import type { HomeTrekCard } from "./types";

/** A trek's card on a page in `language` (its words; the trek's own text is in `row.locale`, the language it links to). */
export const toTrekCard = (row: WebTrekRow, photosBaseUrl: string, homeSlug: string | null, language: SiteLanguage): HomeTrekCard => ({
  slug: row.slug,
  mainSlug: row.main_slug,
  currency: row.currency,
  language: row.locale,
  name: row.name,
  summary: row.summary.trim(),
  region: row.region_name,
  days: row.days,
  difficulty: difficultyLabel(row.difficulty, language),
  maxAltitudeM: row.max_altitude_m,
  season: row.season_label.trim(),
  seasons: row.seasons,
  priceFromUsd: row.price_from,
  image: coverImage(row, photosBaseUrl, row.name),
  hasPage: row.has_page,
  isPopular: row.is_popular,
  level: row.difficulty,
  href: row.main_slug === homeSlug ? routesOf(row.locale).home : pagePath(row.slug, row.locale),
});
