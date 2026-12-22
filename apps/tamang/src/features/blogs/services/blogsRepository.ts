import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl } from "@/env";
import { getTrekCards } from "@/features/home/services/homeRepository";
import { check } from "@/features/home/services/trekRowsRepository";
import { toSitePageTop } from "@/features/site-pages/sitePageRows";
import { getSitePageRow } from "@/features/site-pages/services/sitePagesRepository";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pickLanguage, readLanguagesFor } from "@/lib/i18n/inLanguage";

import { pickStartHere, toBlogListItems } from "../blogsRows";
import { BLOGS_WORDS } from "../blogsWords";
import type { BlogsPageData } from "../types";

/** This website's blogs that have a page in the page's language (published in it), with when each last changed. */
export const listBlogPages = async () => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.travelGuides);
  cacheLife(DATABASE_CACHE_LIFE);

  const blogs = await createDatabaseClient().from("web_travel_guides").select("slug, published_on, updated_on").eq("locale", language);
  return check(blogs, "the travel guides").map((blog) => ({ slug: blog.slug, modified: blog.updated_on ?? blog.published_on }));
};

/**
 * The travel guides page, read once and cached: its top, every guide, "Start with these" and the main trek for the call to
 * action. Throws when the database can't be read (a failed refresh keeps the last good page).
 */
export const getBlogsPage = async (): Promise<BlogsPageData> => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.pages, CACHE_TAGS.travelGuides, CACHE_TAGS.treks);
  cacheLife(DATABASE_CACHE_LIFE);

  // Every guide: in this language where translated, else in the main language (linking to its page there).
  const [row, rows, { trekCard }] = await Promise.all([
    getSitePageRow("travel-guides"),
    createDatabaseClient().from("web_travel_guides").select("*").in("locale", readLanguagesFor(language)),
    getTrekCards(),
  ]);
  const guides = toBlogListItems(pickLanguage(check(rows, "the travel guides"), language, (guide) => guide.main_slug), photosPublicBaseUrl, language);
  const top = toSitePageTop(row, photosPublicBaseUrl, BLOGS_WORDS[language].travelGuides);
  return { language, top, guides, startHere: pickStartHere(guides), trek: trekCard };
};
