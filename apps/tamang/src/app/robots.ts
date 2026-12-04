import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { readSiteState } from "@/features/sitemap/services/sitemapSource";
import { routesOf } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

/**
 * /robots.txt: nothing may be crawled until the website goes live in the admin's Sites; after that, everything but the
 * redirects and the blogs' search results in every language the website offers (/blogs?q=, /de/blog?q=). Read on each
 * request, so setting "Live" or a language takes effect without a deploy.
 */
const robots = async (): Promise<MetadataRoute.Robots> => {
  await connection();
  const { isLive, languages } = await readSiteState();
  if (!isLive) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/whatsapp", "/email", "/review", "/language", ...languages.map((language) => `${routesOf(language).blogs}?*q=`)] }, sitemap: absoluteUrl("/sitemap.xml") };
};

export default robots;
