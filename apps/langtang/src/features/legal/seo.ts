import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { datesJsonLd } from "@ttn/site-data/pageDates";
import type { Metadata } from "next";

import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pageMetadata } from "@/lib/pageMetadata";
import { webPageJsonLd } from "@/lib/pageJsonLd";

import { legalPage } from "./legalPages";
import { getLegalDoc } from "./services/legalRepository";
import type { LegalDoc, LegalSlug } from "./types";

/** A legal page's tags: its Google result, the website's own share picture, and listed only where it has search value. */
export const legalMetadata = async (slug: LegalSlug): Promise<Metadata> => {
  const [doc, { shareImageBase }, { seo }] = await Promise.all([getLegalDoc(slug), getSiteSettings(), getHomeData()]);
  const { isListed, path } = legalPage(slug, await currentLanguage());
  return pageMetadata({ path, title: doc.seo.title, description: doc.seo.description, shareImageBase, dates: doc.dates, isLive: seo.isLive, isListed });
};

/** The page at its address in the page's language, the language of its text, and its dates. */
export const legalJsonLd = (doc: LegalDoc, language: SiteLanguage) => ({
  "@context": "https://schema.org",
  ...webPageJsonLd({ path: legalPage(doc.slug, language).path, language: doc.language, details: { name: doc.seo.title, ...datesJsonLd(doc.dates) } }),
});
