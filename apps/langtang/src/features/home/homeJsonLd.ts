import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { imageFileUrl } from "@ttn/site-data/images";
import { datesJsonLd } from "@ttn/site-data/pageDates";

import { organizationId } from "@/features/site-settings/organizationJsonLd";
import { nodeRef, pageNodeIds, webPageJsonLd } from "@/lib/pageJsonLd";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

import { SECTION_WORDS } from "./words/sectionWords";
import type { HomeSeo, HomeTrek } from "./types";

/** Google reads one file of each photo, about this wide. */
const IMAGE_WIDTH = 1200;

/** The trek's days in the page's language, one ListItem each ("Day 1: Kathmandu to Thulo Syabru"), and its length (P8D). */
const itineraryJsonLd = ({ days, itinerary }: HomeTrek, language: SiteLanguage) => {
  const words = SECTION_WORDS[language];
  return {
    ...(days > 0 ? { duration: `P${days}D` } : {}),
    ...(itinerary.days.length
      ? {
          itinerary: {
            "@type": "ItemList",
            numberOfItems: itinerary.days.length,
            itemListElement: itinerary.days.map((day, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: { "@type": "Place", name: day.title ? words.day.title(day.number, day.title) : words.profile.day(day.number) },
            })),
          },
        }
      : {}),
  };
};

type TrekPageInput = { trek: HomeTrek; seo: HomeSeo; language: SiteLanguage; path: string; hasBreadcrumb?: boolean };

/** The page (with its dates), the trek shown on it ("#trip") and its questions. No rating: Google refuses self-serving ones. */
export const trekPageNodes = ({ trek, seo, language, path, hasBreadcrumb = false }: TrekPageInput) => {
  const prices = trek.pricing.prices.map((price) => price.priceUsd);
  const ids = pageNodeIds(path);
  return [
    webPageJsonLd({ path, language, hasBreadcrumb, mainEntity: nodeRef(ids.trip), details: { name: seo.title, ...datesJsonLd(seo.dates) } }),
    {
      "@type": "TouristTrip",
      "@id": ids.trip,
      mainEntityOfPage: nodeRef(ids.webpage),
      name: trek.name,
      description: seo.description,
      url: ids.url,
      image: trek.photos.map((photo) => absoluteUrl(imageFileUrl(photo, IMAGE_WIDTH))),
      touristType: "Trekkers",
      ...itineraryJsonLd(trek, language),
      provider: { "@id": organizationId(), name: SITE_NAME },
      ...(prices.length
        ? { offers: { "@type": "AggregateOffer", priceCurrency: trek.currency, lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: prices.length, url: ids.url } }
        : {}),
    },
    ...(trek.faq.items.length
      ? [{ "@type": "FAQPage", mainEntity: trek.faq.items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }]
      : []),
  ];
};

/** Home is the main trek's page: its nodes at Home's address in the page's language. */
export const homeJsonLd = (trek: HomeTrek, seo: HomeSeo, language: SiteLanguage, path: string) => ({
  "@context": "https://schema.org",
  "@graph": trekPageNodes({ trek, seo, language, path }),
});
