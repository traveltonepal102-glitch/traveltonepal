import type { Metadata } from "next";

import { trekPageNodes } from "@/features/home/homeJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import { pagePath, routesOf } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/pageJsonLd";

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
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...trekPageNodes({ trek, seo, language, path, hasBreadcrumb: true }),
      breadcrumbJsonLd(path, [
        { name: words.home, path: routes.home },
        { name: words.treks, path: routes.treks },
        { name: trek.name, path },
      ]),
    ],
  };
};
