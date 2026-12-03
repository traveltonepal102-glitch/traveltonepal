import "server-only";
import { readPageVersions } from "@ttn/site-data/i18n/pageVersions";
import type { PageVersions } from "@ttn/site-data/i18n/pageVersions";
import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { MAIN_LANGUAGE, WEBSITE_LANGUAGES } from "@/lib/languages";

/**
 * Which language every page exists in (hreflang links, pages not published in a language, the language switch).
 * Cached under the shared tags: a page published in one language changes the others' hreflang links too, and every
 * save refreshes the shared tag. Throws when the database can't be read.
 */
export const getPageVersions = async (): Promise<PageVersions> => {
  "use cache";
  cacheTag(CACHE_TAGS.pages, CACHE_TAGS.treks, CACHE_TAGS.travelGuides);
  cacheLife(DATABASE_CACHE_LIFE);

  return readPageVersions(createDatabaseClient(), MAIN_LANGUAGE, WEBSITE_LANGUAGES);
};
