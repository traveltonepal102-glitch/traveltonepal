import "server-only";
import { OG_LOCALES } from "@ttn/config/siteLanguage";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { hreflangUrls } from "@/lib/i18n/hreflang";
import { MAIN_LANGUAGE } from "@/lib/languages";

import type { PageRef } from "./pageVersions";
import { readyLanguages as readyLanguagesIn, versionPaths } from "./pageVersions";
import { getPageVersions } from "./services/pageVersionsRepository";

/**
 * A page's metadata with its versions in the other languages (2026-11-29): hreflang links with x-default (only for a page
 * that exists in more than one language) and og:locale with the other languages as og:locale:alternate. The canonical
 * address stays the page's own.
 */
export const withLanguageVersions = async (metadata: Metadata, ref: PageRef): Promise<Metadata> => {
  const [language, versions] = await Promise.all([currentLanguage(), getPageVersions()]);
  const paths = versionPaths(versions, ref);
  const others = versions.languages.filter((item) => item !== language && paths[item]);
  return {
    ...metadata,
    alternates: { ...metadata.alternates, ...(others.length > 0 && { languages: hreflangUrls(paths) }) },
    ...(metadata.openGraph && { openGraph: { ...metadata.openGraph, locale: OG_LOCALES[language], alternateLocale: others.map((item) => OG_LOCALES[item]) } }),
  };
};

/**
 * For a page not published in the page's language: a temporary redirect to its main language's page (the website's
 * menus and links name every fixed page in every language, and Risk C of the 2026-11-29 plan: an address in a language
 * never dead-ends), or a 404 when it has none. Temporary (307), so it stops once the page is published in the language.
 */
export const requireInLanguage = async (ref: PageRef) => {
  const [language, versions] = await Promise.all([currentLanguage(), getPageVersions()]);
  const paths = versionPaths(versions, ref, { forGoogle: false });
  if (paths[language]) return;
  const main = paths[MAIN_LANGUAGE];
  if (main && language !== MAIN_LANGUAGE) redirect(main);
  notFound();
};

/** The languages the website offers (the main one first), for the layout. */
export const offeredLanguages = async () => (await getPageVersions()).languages;

/**
 * The offered languages a visitor can switch to now: those whose Home exists (its top published in it). The others show
 * in the language menu as "coming soon", so choosing a language never does nothing.
 */
export const readyLanguages = async () => readyLanguagesIn(await getPageVersions());
