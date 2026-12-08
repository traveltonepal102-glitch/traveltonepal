import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { datesJsonLd } from "@ttn/site-data/pageDates";

import { blogsPagePath, routesOf } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

import { BLOGS_PER_PAGE } from "./blogFiltering";
import { BLOGS_WORDS } from "./blogsWords";
import type { BlogsPageData } from "./types";

/** "Blogs" on the first page of the list, "Blogs (page 2)" / "Blog (Seite 2)" after it: no two pages share a title. */
export const blogsPageTitle = (title: string, page: number, language: SiteLanguage) => (page > 1 ? BLOGS_WORDS[language].pageTitle(title, page) : title);

/**
 * One page of the list as a CollectionPage (with its dates and language) naming the blogs that page shows, numbered
 * through the whole list, each at its own address (a blog not translated yet: its main language's), and the breadcrumb.
 */
export const blogsJsonLd = ({ language, top, guides }: BlogsPageData, page = 1, perPage = BLOGS_PER_PAGE) => {
  const first = (page - 1) * perPage;
  const routes = routesOf(language);
  const words = BLOGS_WORDS[language];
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
          itemListElement: guides.slice(first, first + perPage).map((guide, index) => ({ "@type": "ListItem", position: first + index + 1, name: guide.title, url: absoluteUrl(guide.href) })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: words.home, item: absoluteUrl(routes.home) },
          { "@type": "ListItem", position: 2, name: words.blogs, item: absoluteUrl(routes.blogs) },
        ],
      },
    ],
  };
};
