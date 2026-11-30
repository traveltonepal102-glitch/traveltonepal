import type { Metadata } from "next";

import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pageMetadata } from "@/lib/pageMetadata";

import type { SitePageTop } from "./types";

/** A fixed page's tags: its Google result from Pages, with the website's own share picture when the page has none. */
export const sitePageMetadata = async (top: SitePageTop, path: string): Promise<Metadata> => {
  const [{ shareImageBase }, { seo }] = await Promise.all([getSiteSettings(await currentLanguage()), getHomeData()]);
  const metadata = pageMetadata({ path, title: top.seo.title, description: top.seo.description, shareImageBase: top.seo.shareImageBase ?? shareImageBase, dates: top.dates, isLive: seo.isLive });
  return top.seo.isTitleTyped ? { ...metadata, title: { absolute: top.seo.title } } : metadata;
};
