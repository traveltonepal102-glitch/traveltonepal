import type { MetadataRoute } from "next";

import { readSiteState, readSitemapSource } from "@/features/sitemap/services/sitemapSource";
import { toSitemapEntries } from "@/features/sitemap/sitemapRows";
import { hreflangUrls } from "@/lib/i18n/hreflang";
import { absoluteUrl } from "@/lib/site";

/**
 * /sitemap.xml: the pages Google may list (see toSitemapEntries); empty until the website is live. A save refreshes it
 * at once, and it is read again within the hour in any case (sitemapSource.ts says why).
 */
const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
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
