import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { guideCacheTag, trekCacheTag } from "@ttn/config/websiteCache";
import { trekSlugsWithDays } from "@ttn/site-data/guidePageJson";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl, trekFilesPublicBaseUrl } from "@/env";
import { getBlogsPage, listBlogPages } from "@/features/blogs/services/blogsRepository";
import { getTrekCards, isSiteLive } from "@/features/home/services/homeRepository";
import { getPageSeoOverrides } from "@/features/site-pages/services/pageSeoOverridesRepository";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pagePath } from "@/lib/routes";

import { toBlogArticle } from "../blogArticleRows";
import type { BlogArticle } from "../types";

/**
 * A blog's full content, cached apart from its page and shared by the website's servers, as a trek's
 * (home/services/trekRowsRepository): only its own saves, its people's and what it names of the treks read it again.
 */
const readBlogRow = async (slug: string, language: SiteLanguage) => {
  "use cache: remote";
  cacheTag(CACHE_TAGS.guidePages, CACHE_TAGS.trekPages, CACHE_TAGS.trekkingGuides);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createDatabaseClient().from("web_travel_guide_pages").select("*").eq("slug", slug).eq("locale", language).maybeSingle();
  if (error) throw new Error(`Could not load the blog "${slug}": ${error.message}`);
  // Its own saves refresh only its page, and so do those of the treks whose days it shows.
  if (data) cacheTag(guideCacheTag(data.main_slug), ...trekSlugsWithDays(data.sections).map(trekCacheTag));
  return data;
};

/**
 * A blog's page, or undefined when there is none. The address comes from the visitor, so it is first looked up among
 * this website's blogs: an unknown address reads nothing more. Throws when the database can't be read.
 */
export const getBlogArticle = async (slug: string): Promise<BlogArticle | undefined> => {
  "use cache";
  const language = await currentLanguage();
  // Its trek cards are published treks, and its people come from Trekking guides.
  cacheTag(CACHE_TAGS.travelGuides, CACHE_TAGS.treks, CACHE_TAGS.trekkingGuides, CACHE_TAGS.pages);
  cacheLife(DATABASE_CACHE_LIFE);

  if (!(await listBlogPages()).some((blog) => blog.slug === slug)) return undefined;
  const [page, { trekCard, otherTreks }, isLive, { guides }, { hidden, canonicals }] = await Promise.all([
    readBlogRow(slug, language),
    getTrekCards(),
    isSiteLive(),
    getBlogsPage(),
    getPageSeoOverrides(),
  ]);
  if (!page) return undefined;

  return toBlogArticle({
    page,
    treks: [...(trekCard ? [trekCard] : []), ...otherTreks],
    guides,
    photosBaseUrl: photosPublicBaseUrl,
    filesBaseUrl: trekFilesPublicBaseUrl,
    isLive,
    isHidden: hidden.has(pagePath(slug, language)),
    canonicalPath: canonicals.get(pagePath(slug, language)),
  });
};
