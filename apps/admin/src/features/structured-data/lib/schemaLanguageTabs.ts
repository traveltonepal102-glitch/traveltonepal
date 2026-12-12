import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { LanguageTab } from "@/components/editor/LanguageTabs";

import type { SchemaPage } from "../types";
import type { PageInLanguage } from "./pageLanguages";

/** "1 schema", "3 schemas" or "None yet". */
export const schemaCountLabel = (count: number) => (count === 0 ? "None yet" : `${count} schema${count === 1 ? "" : "s"}`);

/** How many blocks the page has in a language. */
export const schemaCountIn = (page: SchemaPage, language: SiteLanguage, mainLanguage: SiteLanguage) =>
  language === mainLanguage ? page.schemaCount : (page.otherLanguages.find((item) => item.language === language)?.schemaCount ?? 0);

/**
 * The structured data editor's language tabs (2026-12-12): each language with its number of blocks. An extra language
 * is flagged when the page is on the website in it and the main language has blocks it hasn't, and says so when the
 * page isn't in that language yet.
 */
export const schemaLanguageTabs = (page: SchemaPage, languages: readonly PageInLanguage[], hrefOf: (language: SiteLanguage) => string): LanguageTab[] => {
  const main = languages.find((item) => item.isMain);
  const mainCount = main ? schemaCountIn(page, main.language, main.language) : 0;
  return languages.map(({ language, isMain, isPublished }) => {
    const count = schemaCountIn(page, language, main?.language ?? language);
    const href = hrefOf(language);
    if (isMain) return { language, href, note: `Main language · ${schemaCountLabel(count).toLowerCase()}` };
    if (!isPublished) return { language, href, note: `${schemaCountLabel(count)} · page not in ${SITE_LANGUAGE_LABELS[language]} yet` };
    return { language, href, note: schemaCountLabel(count), isAlert: count === 0 && mainCount > 0 };
  });
};
