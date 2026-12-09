import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { HomeTrekCard } from "@/features/home/types";
import { formatPrice } from "@/lib/format";

import { TREKS_PAGE } from "./treksPageWords";

export type TreksFact = { value: string; label: string };

type FactTrek = Pick<HomeTrekCard, "days" | "priceFromUsd" | "currency">;

const range = (values: number[]) => {
  const low = Math.min(...values);
  const high = Math.max(...values);
  return low === high ? `${low}` : `${low}–${high}`;
};

/**
 * The facts in the Treks page's top (decided 2026-12-09), all from the treks shown: how many, their days from the
 * shortest to the longest, the lowest price per person (in the first trek's currency, so prices in two currencies are
 * never compared) and that every trek is private. A fact the treks don't give is left out; no treks, no facts.
 */
export const treksFacts = (treks: readonly FactTrek[], language: SiteLanguage): TreksFact[] => {
  if (treks.length === 0) return [];
  const words = TREKS_PAGE[language].facts;
  const days = treks.flatMap((trek) => (trek.days ? [trek.days] : []));
  const currency = treks[0]?.currency;
  const prices = treks.flatMap((trek) => (trek.priceFromUsd !== null && trek.currency === currency ? [trek.priceFromUsd] : []));

  return [
    { value: `${treks.length}`, label: treks.length === 1 ? words.trek : words.treks },
    ...(days.length > 0 ? [{ value: range(days), label: words.days }] : []),
    ...(prices.length > 0 && currency ? [{ value: formatPrice(Math.min(...prices), language, currency), label: words.priceFrom }] : []),
    { value: words.privateValue, label: words.privateLabel },
  ];
};
