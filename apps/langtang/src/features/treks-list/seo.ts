import type { Metadata } from "next";

import { getHomeData } from "@/features/home/services/homeRepository";
import type { HomeTrekCard } from "@/features/home/types";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { pageMetadata } from "@/lib/pageMetadata";
import { ROUTES } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

/** The Treks page has no row in Pages (decided 2026-11-27, Trek Langtang only): its words are here. */
export const TREKS_PAGE = {
  eyebrow: "Langtang National Park · Nepal",
  heading: "Our Langtang treks",
  intro: "Every trek is private and starts on the day you choose, with a local guide from the Langtang region. Pick the valley, the sacred lakes or the Tamang villages.",
  seoTitle: "Langtang treks: Langtang Valley, Gosaikunda and Tamang Heritage",
  seoDescription:
    "All our private Langtang treks with local guides: the Langtang Valley Trek in 8 days, the Langtang Gosaikunda Trek and the Tamang Heritage Trail, with days, difficulty and prices.",
} as const;

/** The Treks page's Google result and share tags: the main trek's share picture, else the website's. */
export const treksMetadata = async (): Promise<Metadata> => {
  const [{ shareImageBase }, { seo }] = await Promise.all([getSiteSettings(), getHomeData()]);
  return pageMetadata({ path: ROUTES.treks, title: TREKS_PAGE.seoTitle, description: TREKS_PAGE.seoDescription, shareImageBase, isLive: seo.isLive });
};

/** The page as a CollectionPage naming its treks in order, and the breadcrumb. */
export const treksJsonLd = (treks: readonly HomeTrekCard[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      url: absoluteUrl(ROUTES.treks),
      name: TREKS_PAGE.seoTitle,
      description: TREKS_PAGE.seoDescription,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: treks.map((trek, index) => ({ "@type": "ListItem", position: index + 1, name: trek.name, url: absoluteUrl(trek.href) })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(ROUTES.home) },
        { "@type": "ListItem", position: 2, name: "Treks", item: absoluteUrl(ROUTES.treks) },
      ],
    },
  ],
});
