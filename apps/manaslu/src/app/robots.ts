import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { readSiteState } from "@/features/sitemap/services/sitemapSource";
import { routesOf } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

/**
 * /robots.txt: nothing may be crawled until the website goes live in the admin's Sites; after that, everything but the
 * redirects and the blogs' and treks' search results in every language the website offers (/blogs?q=, /de/blog?q=). Setting "Live"
 * or a language refreshes it at once, without a deploy (and within the hour in any case, see sitemapSource.ts).
 */
const robots = async (): Promise<MetadataRoute.Robots> => {
  await connection();
  const { isLive, languages } = await readSiteState();
  if (!isLive) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/whatsapp", "/email", "/review", "/language", ...languages.flatMap((language) => [`${routesOf(language).blogs}?*q=`, `${routesOf(language).treks}?*q=`])] }, sitemap: absoluteUrl("/sitemap.xml") };
};

export default robots;
