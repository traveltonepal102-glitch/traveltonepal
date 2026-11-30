import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { listBlogPages } from "@/features/blogs/services/blogsRepository";
import { listTrekPages } from "@/features/trek-page/services/trekPagesList";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pagePath, routesOf } from "@/lib/routes";

import { toPageSeoOverrides } from "../pageSeoOverrides";

/** The Google cards' choices for this website's treks and blogs in the page's language, by their address in it. Throws on a database error. */
export const getPageSeoOverrides = async () => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.treks, CACHE_TAGS.travelGuides, CACHE_TAGS.pages);
  cacheLife(DATABASE_CACHE_LIFE);
  const routes = routesOf(language);

  const [{ data, error }, treks, blogs] = await Promise.all([createDatabaseClient().from("web_page_seo_overrides").select("*").eq("locale", language), listTrekPages(), listBlogPages()]);
  if (error) throw new Error(`Could not load the pages' Google settings: ${error.message}`);
  return toPageSeoOverrides(data, new Set<string>([routes.home, routes.about, routes.contact, routes.blogs, ...[...treks, ...blogs].map((page) => pagePath(page.slug, language))]));
};

