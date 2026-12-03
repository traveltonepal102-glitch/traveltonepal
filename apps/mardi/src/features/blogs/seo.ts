import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { datesJsonLd } from "@ttn/site-data/pageDates";

import { blogsPagePath, routesOf } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

import { BLOGS_PER_PAGE, blogPageCount, splitFeaturedBlog } from "./blogFiltering";
import { BLOGS_WORDS } from "./blogsWords";
import type { BlogsPageData } from "./types";

/** "Blogs" on the first page of the list, "Blogs (page 2)" / "Blog (Seite 2)" after it: no two pages share a title. */
export const blogsPageTitle = (title: string, page: number, language: SiteLanguage) => (page > 1 ? BLOGS_WORDS[language].pageTitle(title, page) : title);

/** How many pages the list has: the "Start here" blog sits above the first page, so the pages hold the others. */
export const blogsListPageCount = ({ guides, featuredSlug }: BlogsPageData, perPage = BLOGS_PER_PAGE) => blogPageCount(splitFeaturedBlog(guides, featuredSlug).listed.length, perPage);

/**
 * One page of the list as a CollectionPage (with its dates and language) naming the blogs that page shows, numbered
 * through the whole list (the "Start here" blog first, on page 1), each at its own address (a blog not translated yet:
 * its main language's), and the breadcrumb in the page's language (its words and addresses).
 */
export const blogsJsonLd = ({ language, top, guides, featuredSlug }: BlogsPageData, page = 1, perPage = BLOGS_PER_PAGE) => {
  const routes = routesOf(language);
  const words = BLOGS_WORDS[language];
  const { featured, listed } = splitFeaturedBlog(guides, featuredSlug);
  const before = featured ? 1 : 0;
  const first = (page - 1) * perPage;
  const shown = [...(featured && page === 1 ? [{ guide: featured, position: 1 }] : []), ...listed.slice(first, first + perPage).map((guide, index) => ({ guide, position: before + first + index + 1 }))];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url: absoluteUrl(blogsPagePath(page, language)),
        name: blogsPageTitle(top.seo.title, page, language),
        description: top.seo.description,
        inLanguage: language,
        ...datesJsonLd(top.dates),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: shown.map(({ guide, position }) => ({ "@type": "ListItem", position, name: guide.title, url: absoluteUrl(guide.href) })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: words.home, item: absoluteUrl(routes.home) },
          { "@type": "ListItem", position: 2, name: words.blog, item: absoluteUrl(routes.blogs) },
        ],
      },
    ],
  };
};
