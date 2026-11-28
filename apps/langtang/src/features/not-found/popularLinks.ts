import type { HomeData } from "@/features/home/types";
import { formatUsd } from "@/lib/format";
import { ROUTES, pagePath } from "@/lib/routes";

export type PopularLink = { href: string; title: string; text: string };

/**
 * "Most people were looking for" (design: 404 page): the main trek's itinerary and prices, the featured travel guide
 * and About, each only when the website has it.
 */
export const popularLinks = ({ trek, trekCard, allGuides }: Pick<HomeData, "trek" | "trekCard" | "allGuides">): PopularLink[] => {
  const guide = allGuides.find((item) => item.isFeatured) ?? allGuides[0];
  return [
    ...(trek && trek.itinerary.days.length > 0 ? [{ href: `${ROUTES.home}#itinerary`, title: `${trek.days}-day itinerary`, text: `Day by day on the ${trek.name}.` }] : []),
    ...(trekCard?.priceFromUsd ? [{ href: `${ROUTES.home}#price`, title: "Price for your group", text: `From ${formatUsd(trekCard.priceFromUsd)} per person, by group size.` }] : []),
    ...(guide ? [{ href: pagePath(guide.slug), title: guide.title, text: guide.text }] : []),
    { href: ROUTES.about, title: "About our team", text: "Local guides from the Langtang region." },
  ];
};
