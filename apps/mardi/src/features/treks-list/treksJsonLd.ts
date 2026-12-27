import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { datesJsonLd } from "@ttn/site-data/pageDates";

import type { HomeTrekCard } from "@/features/home/types";
import type { SitePageTop } from "@/features/site-pages/types";
import { routesOf } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

import { TREKS_PAGE } from "./treksPageWords";

/** The page as a CollectionPage in its language naming its treks in order (each at its own address), and the breadcrumb. */
export const treksJsonLd = (top: SitePageTop, treks: readonly HomeTrekCard[], language: SiteLanguage) => {
  const routes = routesOf(language);
  const words = TREKS_PAGE[language];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url: absoluteUrl(routes.treks),
        name: top.seo.title,
        description: top.seo.description,
        inLanguage: language,
        ...datesJsonLd(top.dates),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: treks.map((trek, index) => ({ "@type": "ListItem", position: index + 1, name: trek.name, url: absoluteUrl(trek.href) })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: words.home, item: absoluteUrl(routes.home) },
          { "@type": "ListItem", position: 2, name: words.treks, item: absoluteUrl(routes.treks) },
        ],
      },
    ],
  };
};
