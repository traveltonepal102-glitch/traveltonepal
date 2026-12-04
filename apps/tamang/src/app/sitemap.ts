import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { readSiteState, readSitemapSource } from "@/features/sitemap/services/sitemapSource";
import { toSitemapEntries } from "@/features/sitemap/sitemapRows";
import { hreflangUrls } from "@/lib/i18n/hreflang";
import { absoluteUrl } from "@/lib/site";

/**
 * /sitemap.xml: the pages Google may list (see toSitemapEntries); empty until the website is live. Rendered on each
 * request from the database as it is now (sitemapSource.ts says why), so a saved, added or deleted trek or blog shows at once.
 */
const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  await connection();
  const { isLive, homeTrekSlug, languages } = await readSiteState();
  if (!isLive) return [];
  const entries = toSitemapEntries(await readSitemapSource(homeTrekSlug, languages));
  // Each page's versions in the other languages (hreflang), with x-default the main language's.
  return entries.map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: entry.modified,
    ...(entry.alternates && { alternates: { languages: hreflangUrls(entry.alternates) } }),
  }));
};

export default sitemap;
