import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { Site } from "../types";
import { languagesOf } from "./siteLanguages";

/**
 * A saved text row of one item in one language. `isPublished` is null where the text has no publish step, and
 * `updatedAt` null where the rows keep no date (authors' and trekking guides' text): never "out of date" then.
 */
export type TranslationRow = { locale: SiteLanguage; updatedAt: string | null; isPublished: boolean | null; slug: string | null };

/**
 * One language's state for an item: the main language; an extra language "missing" (nothing typed), "draft" (saved, not
 * on the website) or "published". `isOutdated`: the main language's text was saved after this one's, so it may need updating.
 */
export type TranslationStatus = {
  language: SiteLanguage;
  state: "main" | "missing" | "draft" | "published";
  isOutdated: boolean;
  /** Its own address in an extra language, null when none (and always for the main language). */
  slug: string | null;
};

/** Each language of the website, the main one first, with the item's state in it. */
export const translationStatuses = (site: Pick<Site, "language" | "extraLanguages">, rows: readonly TranslationRow[]): TranslationStatus[] => {
  const main = rows.find((row) => row.locale === site.language);
  return languagesOf(site).map((language) => {
    if (language === site.language) return { language, state: "main", isOutdated: false, slug: null };
    const row = rows.find((item) => item.locale === language);
    if (!row) return { language, state: "missing", isOutdated: false, slug: null };
    return {
      language,
      state: row.isPublished === false ? "draft" : "published",
      isOutdated: Boolean(main?.updatedAt && row.updatedAt && Date.parse(main.updatedAt) > Date.parse(row.updatedAt)),
      slug: row.slug,
    };
  });
};

const STATE_LABELS: Record<TranslationStatus["state"], string> = { main: "Main language", missing: "Not started", draft: "Draft", published: "Published" };

/** "Draft · main language changed since", for a tab or a list. */
export const translationStatusLabel = (status: TranslationStatus) =>
  status.isOutdated ? `${STATE_LABELS[status.state]} · main language changed since` : STATE_LABELS[status.state];

/**
 * The rows of an editor that saves several items together (the list pages, the legal pages) as one item: a language
 * counts as typed when every item has it, published when every item is, and out of date when any item is (its
 * oldest save against the main language's newest).
 */
export const mergeTranslationRows = (groups: readonly (readonly TranslationRow[])[], mainLanguage: SiteLanguage): TranslationRow[] => {
  const locales = [...new Set(groups.flat().map((row) => row.locale))];
  return locales.flatMap((locale) => {
    const rows = groups.map((group) => group.find((row) => row.locale === locale));
    if (rows.some((row) => !row)) return [];
    const present = rows.filter((row): row is TranslationRow => Boolean(row));
    const dates = present.flatMap((row) => (row.updatedAt ? [row.updatedAt] : [])).sort();
    return [
      {
        locale,
        updatedAt: (locale === mainLanguage ? dates.at(-1) : dates[0]) ?? null,
        isPublished: present.every((row) => row.isPublished !== false),
        slug: null,
      },
    ];
  });
};
