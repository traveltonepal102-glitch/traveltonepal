import "server-only";

import { createDatabaseClient, WEBSITE_LOCALE } from "@/lib/database";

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

/** Whether a Super admin set the website "Live" in Sites, and its main trek. */
export const readSiteState = async () => {
  const { data, error } = await createDatabaseClient().from("web_site").select("is_live, home_trek_slug").single();
  if (error || !data) throw new Error(`Could not load the website for the sitemap: ${error?.message ?? "nothing found"}`);
  return { isLive: data.is_live, homeTrekSlug: data.home_trek_slug };
};

/** The rows the sitemap lists, as the database has them now. */
export const readSitemapSource = async (homeTrekSlug: string | null): Promise<SitemapSource> => {
  const client = createDatabaseClient();
  const [pages, treks, blogs, seoOverrides] = await Promise.all([
    client.from("web_site_pages").select("slug, published_at, updated_at, content").in("slug", SITEMAP_PAGE_SLUGS),
    client.from("web_treks").select("slug, updated_at, has_page").eq("locale", WEBSITE_LOCALE),
    client.from("web_travel_guides").select("slug, published_on, updated_on").eq("locale", WEBSITE_LOCALE),
    client.from("web_page_seo_overrides").select("*").eq("locale", WEBSITE_LOCALE),
  ]);
  return {
    homeTrekSlug,
    pages: rowsOf(pages, "the fixed pages"),
    treks: rowsOf(treks, "the treks"),
    blogs: rowsOf(blogs, "the blogs"),
    seoOverrides: rowsOf(seoOverrides, "the Google settings"),
  };
};
