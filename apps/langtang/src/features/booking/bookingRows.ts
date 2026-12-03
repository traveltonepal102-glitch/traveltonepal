import { groupRanges } from "@/features/home/groupSizes";
import type { HomeTrek, HomeTrekCard } from "@/features/home/types";

import { porterOf } from "./bookingCost";
import type { BookingTrek } from "./types";

/** A trek as the booking page offers it, from its card and its page's data (prices, months, what is not included). */
export const toBookingTrek = (card: HomeTrekCard, trek: HomeTrek): BookingTrek => {
  const prices = trek.pricing.prices;
  const ranges = groupRanges(prices);
  return {
    slug: card.slug,
    name: trek.name,
    days: trek.days || card.days || 1,
    href: card.href,
    image: card.image ?? trek.photos[0],
    prices: prices.map((price, index) => ({ label: price.label, priceUsd: price.priceUsd, range: ranges[index] })),
    ratings: trek.months?.ratings ?? [],
    currency: trek.currency,
    porter: porterOf(trek.inclusions.excluded),
    included: trek.inclusions.included.map((point) => point.title).filter(Boolean),
  };
};

/** The trek a link asked for (`?trek=`), else the first one (the main trek). */
export const pickTrek = (treks: readonly BookingTrek[], slug: string | null) => treks.find((trek) => trek.slug === slug) ?? treks[0];
