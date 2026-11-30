import type { Metadata } from "next";

import { homeJsonLd } from "@/features/home/homeJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import { pagePath, routesOf } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

import { TREK_PAGE_WORDS } from "./trekPageWords";
import type { TrekPageData } from "./types";

/** A trek page's tags: its Google result as typed, its canonical address and whether Google may list it. */
export const trekPageMetadata = ({ language, trek, seo, isHidden, canonicalPath }: TrekPageData): Metadata => {
  const { title, description, shareImageBase, dates, isLive } = seo;
  return {
    ...pageMetadata({ path: canonicalPath ?? pagePath(trek.slug, language), title, description, shareImageBase, dates, isLive, isListed: !isHidden }),
    title: { absolute: title },
  };
};

/** The trek as on the home page, with this page's address and its breadcrumb. */
export const trekPageJsonLd = ({ language, trek, seo }: TrekPageData) => {
  const routes = routesOf(language);
  const words = TREK_PAGE_WORDS[language];
  const path = pagePath(trek.slug, language);
  const { "@context": context, "@graph": graph } = homeJsonLd(trek, seo, path);
  return {
    "@context": context,
    "@graph": [
      ...graph,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: words.home, item: absoluteUrl(routes.home) },
          { "@type": "ListItem", position: 2, name: words.treks, item: absoluteUrl(routes.treks) },
          { "@type": "ListItem", position: 3, name: trek.name, item: absoluteUrl(path) },
        ],
      },
    ],
  };
};
