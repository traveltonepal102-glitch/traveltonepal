import type { TREK_OUTLINE_COLUMNS } from "@ttn/config/websiteCache";

import type { WebTrekPageRow } from "./database.types";
import { readFaqGroups, readGroupPrices, readPoints } from "./trekPageJson";

/** What a footer links to on the main trek's page. */
export type TrekOutline = {
  mainSlug: string;
  /** The parts its page has, named as in the trek editor's order of sections. */
  sections: readonly string[];
  showsGoogleReviews: boolean;
};

type ColumnOf<List extends string> = List extends `${infer Column}, ${infer Rest}` ? Column | ColumnOf<Rest> : List;

/** The columns it is worked out from: the admin compares the same ones to know when the footers change. */
export type TrekOutlineRow = Pick<WebTrekPageRow, ColumnOf<typeof TREK_OUTLINE_COLUMNS>>;

const MONTH_RATINGS: readonly string[] = ["best", "possible", "avoid"];

const hasMonths = (ratings: readonly string[] | null) => (ratings ?? []).filter((rating) => MONTH_RATINGS.includes(rating)).length === 12;

/** The same rules as the pages' own sections (each website's `toSections`), from a few columns instead of the whole trek. */
export const toTrekOutline = (row: TrekOutlineRow): TrekOutline => {
  const has: Record<string, boolean> = {
    // A trek has a page only with a day-by-day plan.
    itinerary: true,
    pricing: readGroupPrices(row.group_prices).length > 0 || hasMonths(row.region_month_ratings),
    inclusions: readPoints(row.included).length + readPoints(row.excluded).length > 0,
    route_map: Boolean(row.map_place?.trim() || row.my_maps_id?.trim()),
    faq: readFaqGroups(row.faqs).length > 0,
  };
  return {
    mainSlug: row.main_slug,
    sections: Object.keys(has).filter((section) => has[section]),
    showsGoogleReviews: !row.hidden_shared_sections.includes("reviews"),
  };
};
