import type { TrekListItem } from "./trekList";
import { TREK_LIST_WORDS } from "./trekListWords";
import type { TrekListLanguage } from "./trekListWords";

const range = (values: readonly number[]) => {
  const low = Math.min(...values);
  const high = Math.max(...values);
  return low === high ? `${low}` : `${low}–${high}`;
};

type TrekListFact = { icon: "treks" | "days" | "price" | "private"; text: string };

/**
 * The facts in the Treks page's top, all from the treks shown: how many, their days from the shortest to the longest,
 * the lowest price (none when the treks have prices in two currencies, which are never compared) and that every trek is
 * private. A fact the treks don't give is left out; no treks, no facts.
 */
export const trekListFacts = (items: readonly TrekListItem[], language: TrekListLanguage, formatPrice: (cheapest: TrekListItem & { price: number }) => string): TrekListFact[] => {
  if (items.length === 0) return [];
  const words = TREK_LIST_WORDS[language].facts;
  const days = items.flatMap((item) => (item.days ? [item.days] : []));
  const priced = items.flatMap((item) => (item.price === null ? [] : [{ ...item, price: item.price }])).toSorted((a, b) => a.price - b.price);
  const cheapest = new Set(priced.map((item) => item.currency)).size === 1 ? priced[0] : undefined;
  return [
    { icon: "treks", text: words.treks(items.length) },
    ...(days.length > 0 ? [{ icon: "days" as const, text: words.days(range(days)) }] : []),
    ...(cheapest ? [{ icon: "price" as const, text: words.from(formatPrice(cheapest)) }] : []),
    { icon: "private", text: words.private },
  ];
};
