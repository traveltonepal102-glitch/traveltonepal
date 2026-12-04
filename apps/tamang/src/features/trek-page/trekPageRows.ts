import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { WebTrekPageRow, WebTrekRow } from "@ttn/site-data/database.types";
import { toPageDates } from "@ttn/site-data/pageDates";
import { firstText } from "@ttn/site-data/rowText";
import { photoShareUrl } from "@ttn/ui/lib/photos";

import type { HomeSeo, HomeTop } from "@/features/home/types";
import { MAIN_LANGUAGE } from "@/lib/languages";

import { TREK_PAGE_WORDS } from "./trekPageWords";

/** A trek page's hero: its headline (else its name) and summary, with buttons to the itinerary and the price, in the page's language (no label of its own: the hero shows the trek's region). */
export const toTrekTop = (summary: WebTrekRow, page: WebTrekPageRow, language: SiteLanguage = MAIN_LANGUAGE): HomeTop => ({
  eyebrow: "",
  heading: firstText(page.headline) ?? summary.name,
  intro: summary.summary.trim(),
  buttonLabel: TREK_PAGE_WORDS[language].itineraryButton,
  secondLabel: TREK_PAGE_WORDS[language].priceButton,
});

/** A trek page's Google result: the trek's own, else its name and summary. The share picture is its chosen one, else its cover, else the website's from Site settings. */
export const toTrekSeo = (summary: WebTrekRow, page: WebTrekPageRow, photosBaseUrl: string, isLive: boolean, siteShareImageBase?: string): HomeSeo => {
  const shareId = page.share_id ?? summary.cover_id;
  return {
    title: firstText(page.seo_title) ?? summary.name,
    description: firstText(page.seo_description) ?? summary.summary.trim(),
    shareImageBase: shareId ? photoShareUrl(`${photosBaseUrl}/${shareId}`) : siteShareImageBase,
    isLive,
    dates: toPageDates(summary.published_at, summary.updated_at),
  };
};
