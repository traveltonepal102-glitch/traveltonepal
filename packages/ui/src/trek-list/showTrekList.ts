import { NO_TREK_LIST_FILTERS, parseTrekListFilters, serializeTrekListFilters } from "../lib/trekList";
import type { TrekListFilters } from "../lib/trekList";

/** The list on the Treks page: "Search" goes to it. */
export const TREK_LIST_ID = "trek-list";

/**
 * Puts a change to the filters in the address without a reload or a server request; Next keeps `useSearchParams` in step
 * with it. It starts from the address itself, not from what is on screen, which can be one quick change behind.
 */
export const changeTrekList = (change: Partial<TrekListFilters> | ((filters: TrekListFilters) => Partial<TrekListFilters>)) => {
  const filters = parseTrekListFilters(window.location.search);
  const query = serializeTrekListFilters({ ...filters, ...(typeof change === "function" ? change(filters) : change) });
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
};

/** Every filter off; the order stays. */
export const clearTrekList = () => changeTrekList(({ sort }) => ({ ...NO_TREK_LIST_FILTERS, sort }));
