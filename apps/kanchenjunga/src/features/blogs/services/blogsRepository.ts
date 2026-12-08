import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl } from "@/env";
import { toLatestGuides } from "@/features/home/homeRows";
import { check } from "@/features/home/services/trekRowsRepository";
import { toSitePageTop } from "@/features/site-pages/sitePageRows";
import { getSitePageRow } from "@/features/site-pages/services/sitePagesRepository";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { formatDay } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pickLanguage, readLanguagesFor } from "@/lib/i18n/inLanguage";

import { BLOGS_WORDS } from "../blogsWords";
import type { BlogListItem, BlogsPageData } from "../types";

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
 * The Blogs page in the page's language, read once and cached per language. Throws when the database can't be read (a
 * failed refresh keeps the last good page).
 */
export const getBlogsPage = async (): Promise<BlogsPageData> => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.pages, CACHE_TAGS.travelGuides);
  cacheLife(DATABASE_CACHE_LIFE);

  // Every blog: in this language where translated, else in the main language (linking to its page there).
  const [row, guides] = await Promise.all([getSitePageRow("travel-guides"), createDatabaseClient().from("web_travel_guides").select("*").in("locale", readLanguagesFor(language))]);
  const rows = pickLanguage(check(guides, "the travel guides"), language, (guide) => guide.main_slug);
  const rowBySlug = new Map(rows.map((guide) => [guide.slug, guide]));
  const items = toLatestGuides(rows, photosPublicBaseUrl, language, rows.length).flatMap((guide): BlogListItem[] => {
    const source = rowBySlug.get(guide.slug);
    if (!source) return [];
    return [{ ...guide, author: source.author_name, readMinutes: source.read_minutes, publishedOn: source.published_on, publishedLabel: formatDay(source.published_on, language) }];
  });
  return { language, top: toSitePageTop(row, photosPublicBaseUrl, BLOGS_WORDS[language].blogs), guides: items };
};
