import "server-only";

import { photosPublicBaseUrl } from "@/env";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { findSitePageRow } from "@/features/site-pages/services/sitePagesRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { toTreksPageTop } from "../treksPageTop";

/**
 * The Treks page: every trek with a page, the main trek first, and its top from Pages › List pages (the website's own
 * words while it has no row in the page's language). Both reads are cached; throws when the database can't be read.
 */
export const getTreksPage = async () => {
  const [row, { trekCard, otherTreks }, language] = await Promise.all([findSitePageRow("treks"), getTrekCards(), currentLanguage()]);
  const treks = [...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage);
  return { language, treks, top: toTreksPageTop(row, language, photosPublicBaseUrl, treks.length) };
};
