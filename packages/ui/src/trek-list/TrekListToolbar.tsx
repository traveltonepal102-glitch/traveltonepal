"use client";

import { useId } from "react";

import type { TrekListSort } from "../lib/trekList";
import type { TrekListWords } from "../lib/trekListWords";
import { changeTrekList } from "./showTrekList";
import type { TrekListIcons } from "./trekListIcons";
import { FOCUS, QUIET_BUTTON } from "./trekListStyles";

type TrekListToolbarProps = {
  shownCount: number;
  activeCount: number;
  sort: TrekListSort;
  sorts: readonly TrekListSort[];
  words: TrekListWords;
  icons: TrekListIcons;
  sidebarId: string;
  isSidebarOpen: boolean;
  onOpenSidebar: () => void;
};

/** Over the cards: how many treks, the order, and on phones and tablets the button for the filters. */
export const TrekListToolbar = ({ shownCount, activeCount, sort, sorts, words, icons, sidebarId, isSidebarOpen, onOpenSidebar }: TrekListToolbarProps) => {
  const id = useId();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <button type="button" aria-expanded={isSidebarOpen} aria-controls={sidebarId} onClick={onOpenSidebar} className={`${QUIET_BUTTON} min-h-11 px-3.5 lg:hidden`}>
          <span className="inline-flex text-(--tl-accent)">{icons.filters}</span>
          {activeCount > 0 ? `${words.filters} (${activeCount})` : words.filters}
        </button>
        <p role="status" className="m-0 text-(--tl-text)">
          <strong className="text-xl text-(--tl-ink)">{shownCount}</strong> {words.found(shownCount)}
        </p>
      </div>
      <div className="flex items-center gap-2 max-sm:w-full">
        <label htmlFor={id} className="flex-none text-sm text-(--tl-muted)">
          {words.sort}
        </label>
        <select
          id={id}
          value={sort}
          onChange={(event) => changeTrekList({ sort: sorts.find((value) => value === event.target.value) ?? "recommended" })}
          className={`min-h-11 min-w-0 cursor-pointer rounded-(--tl-control) border border-solid border-(--tl-field) bg-white px-3 font-[inherit] text-base font-semibold text-(--tl-ink) max-sm:flex-1 ${FOCUS}`}
        >
          {sorts.map((value) => (
            <option key={value} value={value}>
              {words.sorts[value]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
