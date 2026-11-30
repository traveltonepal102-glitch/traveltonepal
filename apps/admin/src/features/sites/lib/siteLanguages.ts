import { isSiteLanguage } from "@ttn/config/siteLanguage";
import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";

import type { Site } from "../types";

type SiteLanguages = Pick<Site, "language" | "extraLanguages">;

/**
 * Several languages on one website (2026-11-29): the main language (`sites.language`) and the extra ones. An editor
 * opens in one of them (`?lang=de`); the main language is the default and needs no `lang` in the address.
 */
export const languagesOf = (site: SiteLanguages): SiteLanguage[] => [site.language, ...site.extraLanguages.filter((language) => language !== site.language)];

/** A language's currency (2026-11-30): the main language's is the website's; an extra language's its own, else the website's. */
export const languageCurrencyOf = (site: Pick<Site, "language" | "currency" | "languageCurrencies">, language: SiteLanguage): SiteCurrency =>
  language === site.language ? site.currency : (site.languageCurrencies[language] ?? site.currency);

/** True for one of the website's extra languages (never the main one). */
export const isExtraLanguage = (site: SiteLanguages, language: SiteLanguage) => language !== site.language && site.extraLanguages.includes(language);

/** The language an editor opens in: the one asked for when the website offers it, else the main language. */
export const editorLanguageOf = (site: SiteLanguages, requested: unknown): SiteLanguage =>
  isSiteLanguage(requested) && languagesOf(site).includes(requested) ? requested : site.language;

/** An editor's address in a language: "lang" set for an extra language, left out for the main one (other query values kept). */
export const withEditorLanguage = (href: string, site: SiteLanguages, language: SiteLanguage) => {
  const url = new URL(href, "http://admin.local");
  if (isExtraLanguage(site, language)) url.searchParams.set("lang", language);
  else url.searchParams.delete("lang");
  return `${url.pathname}${url.search}`;
};
