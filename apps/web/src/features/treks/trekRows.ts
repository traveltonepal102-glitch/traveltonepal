import { byListPosition } from "@ttn/site-data/listOrder";

import { toPageDates } from "@/features/seo/webPage";
import { coverImage } from "@/lib/images";
import { firstText } from "@/lib/rowText";
import type { WebTrekRow } from "@/lib/supabase/database.types";

import { readRoute } from "./route";
import type { TrekDifficulty, TrekSummary } from "./types";

const DIFFICULTY: Record<WebTrekRow["difficulty"], TrekDifficulty> = {
  easy: "Easy",
  moderate: "Moderate",
  challenging: "Challenging",
  strenuous: "Strenuous",
};

/**
 * The website's "Recommended" order: the treks pinned in the admin's "Order on the website" first, in that order, then
 * popular treks, then A–Z, then by address so it never flips.
 */
const byRecommended = (a: TrekSummary, b: TrekSummary) =>
  byListPosition(a.listPosition, b.listPosition) ||
  Number(b.isPopular) - Number(a.isPopular) || a.name.localeCompare(b.name) || a.slug.localeCompare(b.slug);

/**
 * The web_treks rows (published treks) as trek summaries, in the "Recommended" order. A trek still missing its
 * name, days or highest point isn't shown (every card shows them).
 */
export const toTrekSummaries = (rows: readonly WebTrekRow[], photosBaseUrl: string): TrekSummary[] =>
  rows
    .flatMap((row): TrekSummary[] => {
      const name = firstText(row.name);
      if (!name || row.days === null || row.max_altitude_m === null) return [];
      const region = row.region_name.trim();
      return [
        {
          slug: row.slug,
          name,
          region,
          regionSlug: row.region_slug,
          route: readRoute(row.route_regions, { slug: row.region_slug, name: region }),
          summary: row.summary.trim(),
          days: row.days,
          maxAltitudeM: row.max_altitude_m,
          difficulty: DIFFICULTY[row.difficulty],
          priceFromUsd: row.price_from ?? undefined,
          seasonLabel: row.season_label.trim(),
          seasons: row.seasons,
          tags: row.tags,
          badge: firstText(row.card_badge),
          isPopular: row.is_popular,
          listPosition: row.list_position ?? undefined,
          hasPage: row.has_page,
          dates: toPageDates(row.published_at, row.updated_at),
          image: coverImage(row, photosBaseUrl, name),
        },
      ];
    })
    .sort(byRecommended);
