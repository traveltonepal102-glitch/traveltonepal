import { TREK_LIST_LENGTHS, TREK_LIST_LEVELS, TREK_LIST_SEASONS, TREK_LIST_SHORTCUTS, TREK_LIST_SORTS, filterTrekList, isInShortcut, isTrekLength } from "./trekList";
import type { TrekListFilters, TrekListItem } from "./trekList";

/** The choices worth offering: a length, season or difficulty some trek has, a quick filter that leaves some treks out. */
export const trekListOptions = (items: readonly TrekListItem[]) => {
  const priced = items.filter((item) => item.price !== null);
  const canSortByPrice = priced.length > 1 && new Set(priced.map((item) => item.currency)).size === 1;
  return {
    lengths: TREK_LIST_LENGTHS.map(({ value }) => value).filter((value) => items.some((item) => isTrekLength(item, value))),
    seasons: TREK_LIST_SEASONS.filter((season) => items.some((item) => item.seasons.includes(season))),
    levels: TREK_LIST_LEVELS.flatMap((level) => {
      const item = items.find((candidate) => candidate.level === level);
      return item ? [{ value: level, label: item.levelLabel }] : [];
    }),
    shortcuts: TREK_LIST_SHORTCUTS.filter((shortcut) => {
      const count = items.filter((item) => isInShortcut(item, shortcut)).length;
      return count > 0 && count < items.length;
    }),
    sorts: TREK_LIST_SORTS.filter((sort) => sort !== "price" || canSortByPrice),
  };
};

/** How many treks one season or difficulty would show beside the other filters (its own list's choices aside). */
export const countTrekListOption = (items: readonly TrekListItem[], filters: TrekListFilters, option: Pick<TrekListFilters, "seasons"> | Pick<TrekListFilters, "levels">) =>
  filterTrekList(items, { ...filters, ...option }).length;

/** The filters set in the sidebar and the search (the quick filter and the order show by themselves). */
export const activeTrekListFilters = ({ q, length, seasons, levels }: TrekListFilters) => Number(q !== "") + Number(length !== null) + seasons.length + levels.length;

export const toggled = <Value extends string>(values: readonly Value[], value: Value) => (values.includes(value) ? values.filter((other) => other !== value) : [...values, value]);
