import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { HomeTrekCard } from "@/features/home/types";
import { routesOf } from "@/lib/routes";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/pageJsonLd";
import { absoluteUrl } from "@/lib/site";

import { TREKS_PAGE } from "./treksPageWords";

/** The page as a CollectionPage in its language naming its treks in order (each at its own address), and the breadcrumb. */
export const treksJsonLd = (treks: readonly HomeTrekCard[], language: SiteLanguage) => {
  const routes = routesOf(language);
  const words = TREKS_PAGE[language];
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageJsonLd({
        type: "CollectionPage",
        path: routes.treks,
        language,
        hasBreadcrumb: true,
        details: { name: words.seoTitle, description: words.seoDescription },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: treks.map((trek, index) => ({ "@type": "ListItem", position: index + 1, name: trek.name, url: absoluteUrl(trek.href) })),
        },
      }),
      breadcrumbJsonLd(routes.treks, [
        { name: words.home, path: routes.home },
        { name: words.treks, path: routes.treks },
      ]),
    ],
  };
};
