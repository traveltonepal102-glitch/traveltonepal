import { isSiteLanguage } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

/**
 * A website's languages (several languages on one website, 2026-11-29): its main one, whose addresses have no prefix,
 * and the ones its code has words for (`SITE_CODE_LANGUAGES` in @ttn/config/sites), each under its own folder (/de/…).
 */
export type SiteLanguageConfig = { main: SiteLanguage; languages: readonly SiteLanguage[] };

/** The language helpers every multi-language website uses, bound to its languages. */
export const createSiteLanguages = ({ main, languages }: SiteLanguageConfig) => {
  const isWebsiteLanguage = (value: unknown): value is SiteLanguage => isSiteLanguage(value) && languages.includes(value);

  /**
   * Rows of several languages cut to one per item (`keyOf`, e.g. the main slug): the row in `language` where it is
   * published, else the main language's (an item not translated yet is still listed, linking to its main language's
   * page, "auf Englisch"). Kept in the main language's order.
   */
  const pickLanguage = <Row extends { locale: string }>(rows: readonly Row[], language: SiteLanguage, keyOf: (row: Row) => string): Row[] => {
    const mainRows = rows.filter((row) => row.locale === main);
    if (language === main) return mainRows;
    const own = new Map(rows.filter((row) => row.locale === language).map((row) => [keyOf(row), row]));
    return mainRows.map((row) => own.get(keyOf(row)) ?? row);
  };

  return {
    MAIN_LANGUAGE: main,
    /** Built ahead, the main language first. */
    WEBSITE_LANGUAGES: [main, ...languages.filter((language) => language !== main)] as readonly SiteLanguage[],
    isWebsiteLanguage,
    /** The `[lang]` root parameter values to build: one per language. */
    languageParams: () => [main, ...languages.filter((language) => language !== main)].map((lang) => ({ lang })),
    /** The language of an address as the browser shows it: "/de/…" is German, anything else the main language. */
    languageOfPath: (pathname: string): SiteLanguage => {
      const first = pathname.split("/")[1];
      return isWebsiteLanguage(first) && first !== main ? first : main;
    },
    /** The languages to read for a page in `language`: its own and, for what isn't translated yet, the main one. */
    readLanguagesFor: (language: SiteLanguage): SiteLanguage[] => [...new Set([language, main])],
    pickLanguage,
  };
};
