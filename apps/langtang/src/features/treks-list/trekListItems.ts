import type { TrekListItem } from "@ttn/ui/lib/trekList";

import type { HomeTrekCard } from "@/features/home/types";

/** The treks as the Treks page's search and filters need them; the search looks in the name, region, difficulty and summary. */
export const toTrekListItems = (treks: readonly HomeTrekCard[]): TrekListItem[] =>
  treks.map((trek) => ({
    id: trek.mainSlug,
    text: [trek.name, trek.region, trek.difficulty, trek.summary].filter(Boolean).join(" "),
    days: trek.days,
    level: trek.level,
    levelLabel: trek.difficulty,
    seasons: trek.seasons,
    maxAltitudeM: trek.maxAltitudeM,
    isPopular: trek.isPopular,
    price: trek.priceFromUsd,
    currency: trek.currency,
  }));
