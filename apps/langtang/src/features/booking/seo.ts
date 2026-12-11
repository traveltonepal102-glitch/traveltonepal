import type { Metadata } from "next";

import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pageMetadata } from "@/lib/pageMetadata";
import { routesOf } from "@/lib/routes";

import { BOOKING_SEO_WORDS } from "./bookingSeoWords";

/** The booking page's Google result and share tags in the page's language: the website's own share picture. */
export const bookingMetadata = async (): Promise<Metadata> => {
  const language = await currentLanguage();
  const [{ shareImageBase }, { seo }] = await Promise.all([getSiteSettings(), getHomeData()]);
  const { title, description } = BOOKING_SEO_WORDS[language];
  return pageMetadata({ path: routesOf(language).book, title, description, shareImageBase, isLive: seo.isLive });
};
