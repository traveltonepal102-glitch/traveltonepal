import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { check } from "@/features/home/services/trekRowsRepository";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

/**
 * This website's treks that have their own page in the page's language (published in it): all with a page but the
 * main one, which is the home page. Addresses are this language's.
 */
export const listTrekPages = async () => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.treks, CACHE_TAGS.pages);
  cacheLife(DATABASE_CACHE_LIFE);

  const client = createDatabaseClient();
  const [site, treks] = await Promise.all([
    client.from("web_site").select("home_trek_slug").single(),
    client.from("web_treks").select("slug, main_slug, updated_at, has_page").eq("locale", language),
  ]);
  const homeSlug = check(site, "the website").home_trek_slug;
  return check(treks, "the treks").flatMap((row) => (row.has_page && row.main_slug !== homeSlug ? [{ slug: row.slug, modified: row.updated_at }] : []));
};
