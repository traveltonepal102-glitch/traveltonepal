import type { WebTravelGuideRow, WebTrekRow } from "./database.types";

/** Unpinned items come after every pinned one (positions are 0, 1, 2…, at most a few hundred). */
const UNPINNED = Number.MAX_SAFE_INTEGER;

/**
 * The admin's "Order on the website" (decided 2026-12-11): the treks and travel guides a website pinned come first in
 * its lists, by their position (`list_position` in `web_treks` and `web_travel_guides`, 0 first); the others keep
 * the list's own order after them. Put it first in a sort: `byListPosition(a.list_position, b.list_position) || …`.
 */
export const byListPosition = (a: number | null | undefined, b: number | null | undefined): number => (a ?? UNPINNED) - (b ?? UNPINNED);

type TrekListRow = Pick<WebTrekRow, "list_position" | "is_popular" | "name" | "main_slug">;

/**
 * A region website's trek lists (header menu, other treks, Treks page): the pinned treks in their order, then the
 * popular ones, then A–Z, then by address so the order never changes between builds. The admin's order panel
 * shows the unpinned treks in this order too.
 */
export const byTrekListOrder = (a: TrekListRow, b: TrekListRow): number =>
  byListPosition(a.list_position, b.list_position) || Number(b.is_popular) - Number(a.is_popular) || a.name.localeCompare(b.name) || a.main_slug.localeCompare(b.main_slug);

type GuideListRow = Pick<WebTravelGuideRow, "list_position" | "published_on" | "title">;

/** A region website's blog lists: the pinned guides in their order, then the newest (the same day: A–Z). */
export const byGuideListOrder = (a: GuideListRow, b: GuideListRow): number =>
  byListPosition(a.list_position, b.list_position) || b.published_on.localeCompare(a.published_on) || a.title.localeCompare(b.title);
