import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { WebSitePageRow } from "@ttn/site-data/database.types";

import { toSitePageTop } from "@/features/site-pages/sitePageRows";
import type { SitePageTop } from "@/features/site-pages/types";

import { TREKS_PAGE } from "./treksPageWords";

/** "{treks}" in the page's words: the number of treks the page lists (Pages › List pages offers it). */
const withTrekCount = (text: string, trekCount: number) => text.replaceAll("{treks}", String(trekCount));

/**
 * The Treks page's top and Google result (decided 2026-12-09): from its row in Pages › List pages when the row is in the
 * page's language, else the website's own words in that language (TREKS_PAGE), so a language not written in Pages
 * yet never shows another language's words. "{treks}" becomes the number of treks.
 */
export const toTreksPageTop = (row: WebSitePageRow | undefined, language: SiteLanguage, photosBaseUrl: string, trekCount: number): SitePageTop => {
  const words = TREKS_PAGE[language];
  const top: SitePageTop =
    row && row.locale === language
      ? toSitePageTop(row, photosBaseUrl, words.treks)
      : { eyebrow: words.eyebrow, heading: words.heading, intro: words.intro, seo: { title: words.seoTitle, isTitleTyped: false, description: words.seoDescription } };
  const count = (text: string) => withTrekCount(text, trekCount);
  return { ...top, heading: count(top.heading), intro: count(top.intro), seo: { ...top.seo, title: count(top.seo.title), description: count(top.seo.description) } };
};
