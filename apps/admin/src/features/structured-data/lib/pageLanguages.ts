import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { languagesOf } from "@/features/sites/lib/siteLanguages";
import type { TranslationRow } from "@/features/sites/lib/translationStatus";
import type { Site } from "@/features/sites/types";

import { fixedPagesFor, itemWebsitePath } from "../constants";
import type { SchemaPage } from "../types";

type LanguageSite = Pick<Site, "kind" | "language" | "extraLanguages">;

/** A page in one of the website's languages: whether the website shows it there, and its address there. */
export type PageInLanguage = {
  language: SiteLanguage;
  isMain: boolean;
  /** Always true for the main language (its own state is the page's `offlineNote`). */
  isPublished: boolean;
  /** e.g. "/de/ueber-uns" or "/de/langtang-tal-trek". */
  websitePath: string;
};

/** "/de" + "/ueber-uns"; Home ("/") is just "/de". */
const underLanguage = (language: SiteLanguage, path: string) => (path === "/" ? `/${language}` : `/${language}${path}`);

/** The page's address in an extra language: a fixed page's in that language, a trek's or guide's own address there (else its main one). */
const extraLanguagePath = (page: SchemaPage, site: LanguageSite, language: SiteLanguage, slug: string | null) => {
  if (page.kind === "page") {
    const path = fixedPagesFor(site.kind, language).find((item) => item.slug === page.key)?.websitePath ?? page.websitePath;
    return underLanguage(language, path);
  }
  // A region website's main trek is its Home.
  if (page.websitePath === "/" || page.kind === "region") return underLanguage(language, page.websitePath);
  return slug ? underLanguage(language, itemWebsitePath(page.kind, slug, site.kind)) : underLanguage(language, page.websitePath);
};

/**
 * The page in each of the website's languages, the main one first (2026-12-12: each language has its own schemas). An
 * extra language counts as published when the page's text there is (`rows`: the page's text rows, translationsRepository).
 */
export const pageLanguages = (page: SchemaPage, site: LanguageSite, rows: readonly TranslationRow[]): PageInLanguage[] =>
  languagesOf(site).map((language) => {
    if (language === site.language) return { language, isMain: true, isPublished: true, websitePath: page.websitePath };
    const row = rows.find((item) => item.locale === language);
    return {
      language,
      isMain: false,
      isPublished: Boolean(row && row.isPublished !== false),
      websitePath: extraLanguagePath(page, site, language, row?.slug ?? null),
    };
  });
