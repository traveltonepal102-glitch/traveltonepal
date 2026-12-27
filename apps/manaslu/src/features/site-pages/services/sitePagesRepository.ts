import "server-only";
import type { SitePageSlug } from "@ttn/site-data/database.types";
import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pickLanguage, readLanguagesFor } from "@/lib/i18n/inLanguage";

/**
 * A fixed page's row in the page's language (the main language's while it isn't published in it: `locale` says which),
 * saved in the admin's Pages; undefined when the website has no such row. Cached per language and refreshed on save;
 * throws when the database can't be read.
 */
export const findSitePageRow = async (slug: SitePageSlug) => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.pages);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createDatabaseClient().from("web_site_pages").select("*").eq("slug", slug).in("locale", readLanguagesFor(language));
  if (error) throw new Error(`Could not load the page "${slug}": ${error.message}`);
  const [row] = pickLanguage(data, language, (page) => page.slug);
  return row;
};

/** A fixed page's row (`findSitePageRow`) that every website has; throws when it is missing. */
export const getSitePageRow = async (slug: SitePageSlug) => {
  const row = await findSitePageRow(slug);
  if (!row) throw new Error(`Could not load the page "${slug}": nothing found`);
  return row;
};
