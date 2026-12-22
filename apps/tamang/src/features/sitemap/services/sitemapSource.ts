import "server-only";

import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS, createDatabaseClient } from "@/lib/database";
import { isWebsiteLanguage, MAIN_LANGUAGE } from "@/lib/languages";

import { SITEMAP_PAGE_SLUGS } from "../sitemapRows";
import type { SitemapSource } from "../sitemapRows";

type Result<Row> = { data: Row | null; error: { message: string } | null };

const rowsOf = <Row>({ data, error }: Result<Row>, what: string): Row => {
  if (error || data === null) throw new Error(`Could not load ${what} for the sitemap: ${error?.message ?? "nothing found"}`);
  return data;
};

/*
 * Cached for an hour at most (decided 2026-12-22), never for the pages' "max": on Vercel each server keeps cached reads
 * in its own memory and only a page being rebuilt is told which saves happened since, so with "max" the live sitemap
 * still listed treks and blogs deleted a week before (2026-11-26). Read on every request instead, each crawler's visit
 * cost the database five reads on every website. Now a save refreshes both files at once (app/api/revalidate), and
 * whatever a server still holds is read again within the hour. The pages' language isn't known here: it is passed in.
 */

/** Whether a Super admin set the website "Live" in Sites, its main trek, and the languages it offers that this app builds. */
export const readSiteState = async () => {
  "use cache";
  cacheTag(CACHE_TAGS.pages, CACHE_TAGS.treks, CACHE_TAGS.settings);
  cacheLife("hours");
  const { data, error } = await createDatabaseClient().from("web_site").select("is_live, home_trek_slug, languages").single();
  if (error || !data) throw new Error(`Could not load the website for the sitemap: ${error?.message ?? "nothing found"}`);
  const languages: SiteLanguage[] = [MAIN_LANGUAGE, ...(data.languages ?? []).filter((language) => language !== MAIN_LANGUAGE && isWebsiteLanguage(language))];
  return { isLive: data.is_live, homeTrekSlug: data.home_trek_slug, languages };
};

/** The rows the sitemap lists. */
export const readSitemapSource = async (homeTrekSlug: string | null, languages: readonly SiteLanguage[]): Promise<SitemapSource> => {
  "use cache";
  cacheTag(CACHE_TAGS.pages, CACHE_TAGS.treks, CACHE_TAGS.travelGuides);
  cacheLife("hours");
  const client = createDatabaseClient();
  const [pages, treks, blogs, seoOverrides] = await Promise.all([
    client.from("web_site_pages").select("slug, locale, published_at, updated_at, content").in("slug", SITEMAP_PAGE_SLUGS).in("locale", languages),
    client.from("web_treks").select("slug, main_slug, locale, updated_at, has_page").in("locale", languages),
    client.from("web_travel_guides").select("slug, main_slug, locale, published_on, updated_on").in("locale", languages),
    client.from("web_page_seo_overrides").select("*").in("locale", languages),
  ]);
  return {
    homeTrekSlug,
    languages,
    pages: rowsOf(pages, "the fixed pages"),
    treks: rowsOf(treks, "the treks"),
    blogs: rowsOf(blogs, "the blogs"),
    seoOverrides: rowsOf(seoOverrides, "the Google settings"),
  };
};
