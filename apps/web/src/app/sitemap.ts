import { toPageDates } from "@ttn/site-data/pageDates";
import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { pathsLeftOutOfSitemap } from "@/features/seo/pageSeoOverrides";
import { getPageSeoOverrides, getSitemapSource } from "@/features/seo/services/pageSeoOverridesRepository";
import { sitemapEntries } from "@/features/seo/sitemapEntries";
import { listTrekSaveTimes } from "@/features/treks/services/treksRepository";
import { SITE_URL } from "@/lib/site";

/**
 * /sitemap.xml: every page worth finding on Google, from the same cached reads the pages use, so it changes when
 * the admin saves (the reads' cache tags) and never lists a page that answers 404, is hidden from Google or names
 * another page as its main version (canonical address). Answered on each request (`connection()`, decided 2026-12-25):
 * built at deploy, Vercel kept serving the deploy's copy whatever was saved since. Its reads are in the cache all
 * servers share ("use cache: remote"), so a crawler's visit costs the database nothing.
 */
const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  await connection();
  const [pages, savedAt] = await Promise.all([getSitemapSource(), listTrekSaveTimes()]);
  const treks = pages.treks.map((trek) => ({ ...trek, dates: trek.dates && savedAt[trek.slug] ? toPageDates(trek.dates.published, savedAt[trek.slug]) : trek.dates }));
  const source = { ...pages, treks };
  return sitemapEntries(source, SITE_URL, pathsLeftOutOfSitemap(await getPageSeoOverrides(source)));
};

export default sitemap;
