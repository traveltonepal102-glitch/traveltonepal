import { byListPosition } from "@ttn/site-data/listOrder";

import type { GuideSummary } from "@/features/guides/types";
import type { TrekSummary } from "@/features/treks/types";
import { formatCount } from "@/lib/format";

/** The featured guide and two more (the guides row has three places). */
const HOME_GUIDE_COUNT = 3;

/**
 * "Nepal trekking guides": up to three published guides, in the order given (featured first). Each card opens
 * the guide's page (GuideCard → guidePath).
 */
export const homeGuides = (guides: readonly GuideSummary[]) => guides.slice(0, HOME_GUIDE_COUNT);

/** Two rows of three on wide screens. */
const HOME_TREK_COUNT = 6;

/**
 * "Popular Nepal treks": six treks with a page, the ones pinned in the admin's "Order on the website" first, then the
 * popular ones, then others (in the website's order) to fill the places left. A trek without a page has no card here
 * (it would open a 404).
 */
export const homeTreks = (treks: readonly TrekSummary[]) =>
  treks
    .filter((trek) => trek.hasPage)
    .toSorted((a, b) => byListPosition(a.listPosition, b.listPosition) || Number(b.isPopular) - Number(a.isPopular))
    .slice(0, HOME_TREK_COUNT);

/** The big tile and seven more fill the home grid; the "See more regions" card takes the last place. */
const HOME_REGION_COUNT = 8;

/** The regions the home page shows (in the website's order), and the rest, named on the "See more regions" card. */
export const homeRegions = <Region>(regions: readonly Region[]) => ({
  shown: regions.slice(0, HOME_REGION_COUNT),
  more: regions.slice(HOME_REGION_COUNT),
});

/** "Nar Phu, Pikey Peak, Tamang Heritage Trail and more.": up to three of the regions not shown. */
export const moreRegionsText = (names: readonly string[]) => {
  const [first, second, third] = names;
  if (!first) return "";
  if (!second) return `Also ${first}.`;
  if (!third) return `${first} and ${second}.`;
  return names.length === 3 ? `${first}, ${second} and ${third}.` : `${first}, ${second}, ${third} and more.`;
};

/** "12 iconic regions. Each one a different Nepal." (design: Main.dc.html) */
export const regionsHeading = (regionCount: number) =>
  regionCount === 1 ? "One iconic region. A different Nepal." : `${regionCount} iconic regions. Each one a different Nepal.`;

/** The trek finder's "any region" choice: "All 9 regions" ("All regions" with fewer than two). */
export const allRegionsLabel = (regionCount: number) => (regionCount > 1 ? `All ${formatCount(regionCount, "region")}` : "All regions");

export type HomeTrekFilter = { key: string; label: string; matches: (trek: TrekSummary) => boolean };

/** Home filter chips; "Under 10 days" uses the shared short-trek limit (up to 9 days). */
const TREK_FILTERS: readonly HomeTrekFilter[] = [
  { key: "classic", label: "Classic routes", matches: (trek) => trek.tags.includes("classic") },
  { key: "quiet", label: "Off the beaten path", matches: (trek) => trek.tags.includes("off-the-beaten-path") },
  { key: "short", label: "Under 10 days", matches: (trek) => trek.days < 10 },
];

/** The chips worth showing: each one at least one trek matches (an empty chip would show no cards). */
export const homeTrekFilters = (treks: readonly TrekSummary[]) => TREK_FILTERS.filter((filter) => treks.some(filter.matches));
