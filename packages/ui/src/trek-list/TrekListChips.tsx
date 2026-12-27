"use client";

import type { TrekListFilters, TrekListItem } from "../lib/trekList";
import type { TrekListWords } from "../lib/trekListWords";
import { changeTrekList, clearTrekList } from "./showTrekList";
import type { TrekListIcons } from "./trekListIcons";
import { FOCUS, TEXT_BUTTON } from "./trekListStyles";

type TrekListChipsProps = { items: readonly TrekListItem[]; filters: TrekListFilters; words: TrekListWords; icons: TrekListIcons };

/** One removable chip per search word or filter in use; nothing while there are none. */
export const TrekListChips = ({ items, filters: { q, length, seasons, levels }, words, icons }: TrekListChipsProps) => {
  const chips = [
    ...(q ? [{ key: "q", label: `“${q}”`, remove: () => changeTrekList({ q: "" }) }] : []),
    ...(length ? [{ key: "length", label: words.lengths[length], remove: () => changeTrekList({ length: null }) }] : []),
    ...seasons.map((season) => ({ key: season, label: words.seasons[season], remove: () => changeTrekList((now) => ({ seasons: now.seasons.filter((other) => other !== season) })) })),
    ...levels.map((level) => ({ key: level, label: items.find((item) => item.level === level)?.levelLabel ?? level, remove: () => changeTrekList((now) => ({ levels: now.levels.filter((other) => other !== level) })) })),
  ];
  if (chips.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map(({ key, label, remove }) => (
        <button
          key={key}
          type="button"
          onClick={remove}
          aria-label={words.removeFilter(label)}
          className={`inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-full border border-solid border-(--tl-accent)/25 bg-(--tl-tint) pr-2 pl-3 font-[inherit] text-sm font-semibold text-(--tl-ink) hover:border-(--tl-accent) ${FOCUS}`}
        >
          {label}
          <span className="inline-flex text-(--tl-accent)">{icons.close}</span>
        </button>
      ))}
      <button type="button" onClick={clearTrekList} className={`${TEXT_BUTTON} min-h-8 px-1`}>
        {words.clearAll}
      </button>
    </div>
  );
};
