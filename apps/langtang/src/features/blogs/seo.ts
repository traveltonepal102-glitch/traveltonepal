import { datesJsonLd } from "@ttn/site-data/pageDates";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { MAIN_LANGUAGE } from "@/lib/languages";
import { blogsPagePath, routesOf } from "@/lib/routes";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/pageJsonLd";
import { absoluteUrl } from "@/lib/site";

import { BLOGS_PER_PAGE } from "./blogFiltering";
import { BLOGS_WORDS } from "./blogsWords";
import type { BlogsPageData } from "./types";

/** "Travel guides" on the first page of the list, "Travel guides (page 2)" after it ("(Seite 2)"): no two pages share a title. */
export const blogsPageTitle = (title: string, page: number, language: SiteLanguage = MAIN_LANGUAGE) => (page > 1 ? BLOGS_WORDS[language].pageTitle(title, page) : title);

/**
 * One page of the list as a CollectionPage (with its dates and language) naming the guides that page shows, numbered
 * through the whole list, each at its own address (a guide not translated yet: its main language's), and the breadcrumb.
 */
export const blogsJsonLd = ({ language, top, guides }: BlogsPageData, page = 1, perPage = BLOGS_PER_PAGE) => {
  const first = (page - 1) * perPage;
  const routes = routesOf(language);
  const words = BLOGS_WORDS[language];
  const path = blogsPagePath(page, language);
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageJsonLd({
        type: "CollectionPage",
        path,
        language,
        hasBreadcrumb: true,
        details: { name: blogsPageTitle(top.seo.title, page, language), description: top.seo.description, ...datesJsonLd(top.dates) },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: guides.slice(first, first + perPage).map((guide, index) => ({ "@type": "ListItem", position: first + index + 1, name: guide.title, url: absoluteUrl(guide.href) })),
        },
      }),
      breadcrumbJsonLd(path, [
        { name: words.home, path: routes.home },
        { name: words.travelGuides, path: routes.blogs },
      ]),
    ],
  };
};
