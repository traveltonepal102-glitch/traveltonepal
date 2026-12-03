import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { HomeData } from "@/features/home/types";
import { formatUsd } from "@/lib/format";
import { routesOf } from "@/lib/routes";

import { NOT_FOUND_WORDS } from "./notFoundWords";

/** `language`: the language of the linked page, when it may differ from the page's (a travel guide not translated yet). */
export type PopularLink = { href: string; title: string; text: string; language?: SiteLanguage };

/**
 * "Most people were looking for" (design: 404 page): the main trek's itinerary and prices, the featured travel guide
 * and About, each only when the website has it, in the page's language.
 */
export const popularLinks = ({ language, trek, trekCard, allGuides }: Pick<HomeData, "language" | "trek" | "trekCard" | "allGuides">): PopularLink[] => {
  const routes = routesOf(language);
  const words = NOT_FOUND_WORDS[language].links;
  const guide = allGuides.find((item) => item.isFeatured) ?? allGuides[0];
  return [
    ...(trek && trek.itinerary.days.length > 0 ? [{ href: `${routes.home}#itinerary`, title: words.itineraryTitle(trek.days), text: words.itineraryText(trek.name) }] : []),
    ...(trekCard?.priceFromUsd ? [{ href: `${routes.home}#price`, title: words.priceTitle, text: words.priceText(formatUsd(trekCard.priceFromUsd, language, trekCard.currency)) }] : []),
    ...(guide ? [{ href: guide.href, title: guide.title, text: guide.text, language: guide.language }] : []),
    { href: routes.about, title: words.aboutTitle, text: words.aboutText },
  ];
};
