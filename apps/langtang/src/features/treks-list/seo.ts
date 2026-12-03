import type { Metadata } from "next";

import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pageMetadata } from "@/lib/pageMetadata";
import { routesOf } from "@/lib/routes";

import { TREKS_PAGE } from "./treksPageWords";

/** The Treks page's Google result and share tags in the page's language: the main trek's share picture, else the website's. */
export const treksMetadata = async (): Promise<Metadata> => {
  const [{ shareImageBase }, { seo }, language] = await Promise.all([getSiteSettings(), getHomeData(), currentLanguage()]);
  const words = TREKS_PAGE[language];
  return pageMetadata({ path: routesOf(language).treks, title: words.seoTitle, description: words.seoDescription, shareImageBase, isLive: seo.isLive });
};
