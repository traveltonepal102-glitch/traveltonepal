import "server-only";

import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { createDatabaseClient } from "@/lib/database";
import { isWebsiteLanguage, MAIN_LANGUAGE } from "@/lib/languages";

import { SITEMAP_PAGE_SLUGS } from "../sitemapRows";
import type { SitemapSource } from "../sitemapRows";

type Result<Row> = { data: Row | null; error: { message: string } | null };

const rowsOf = <Row>({ data, error }: Result<Row>, what: string): Row => {
  if (error || data === null) throw new Error(`Could not load ${what} for the sitemap: ${error?.message ?? "nothing found"}`);
  return data;
};

/*
 * Read straight from the database, never through the pages' cached reads ("use cache"). On Vercel each server keeps
 * those reads in its own memory, and only a page being rebuilt is told which saves happened since; sitemap.xml and
 * robots.txt are not, so their cached reads kept the treks and blogs of the deploy (decided 2026-11-26, after the live
 * sitemap still listed treks and blogs deleted a week before). The routes call connection() and are rendered per request.
 */

/** Whether a Super admin set the website "Live" in Sites, its main trek, and the languages it offers that this app builds. */
export const readSiteState = async () => {
  const { data, error } = await createDatabaseClient().from("web_site").select("is_live, home_trek_slug, languages").single();
  if (error || !data) throw new Error(`Could not load the website for the sitemap: ${error?.message ?? "nothing found"}`);
  const languages: SiteLanguage[] = [MAIN_LANGUAGE, ...(data.languages ?? []).filter((language) => language !== MAIN_LANGUAGE && isWebsiteLanguage(language))];
  return { isLive: data.is_live, homeTrekSlug: data.home_trek_slug, languages };
};

/** The rows the sitemap lists, as the database has them now. */
export const readSitemapSource = async (homeTrekSlug: string | null, languages: readonly SiteLanguage[]): Promise<SitemapSource> => {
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
