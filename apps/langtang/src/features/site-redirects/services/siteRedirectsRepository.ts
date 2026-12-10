import "server-only";
import { REDIRECT_LIMITS } from "@ttn/config/redirectPaths";
import { findSiteRedirect } from "@ttn/site-data/siteRedirects";
import { cacheLife, cacheTag } from "next/cache";
import { permanentRedirect, redirect } from "next/navigation";

import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { sitePath } from "@/lib/routes";

/** This website's redirects from admin › Redirects: one small list, read once and kept until the admin saves it. */
const readSiteRedirects = async () => {
  "use cache";
  cacheTag(CACHE_TAGS.redirects);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createDatabaseClient().from("web_site_redirects").select("from_path, to_path, is_permanent").limit(REDIRECT_LIMITS.perSite);
  if (error) throw new Error(`Could not load the redirects: ${error.message}`);
  return data;
};

/**
 * For an address no page answered (`visitedPath` as the visitor typed it, with its language folder): when admin ›
 * Redirects lists it, answer with its redirect (308 permanent, 307 for a while); otherwise return, and the page answers 404.
 */
export const followSiteRedirect = async (visitedPath: string) => {
  const target = findSiteRedirect(await readSiteRedirects(), visitedPath);
  if (!target) return;
  // A page of this website typed as "/about" goes straight to "/about/" (no second redirect).
  const toPath = sitePath(target.toPath);
  if (target.isPermanent) permanentRedirect(toPath);
  redirect(toPath);
};
