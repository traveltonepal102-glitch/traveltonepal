"use client";

import type { ReactNode } from "react";

import type { TrekListFilters, TrekListItem } from "../lib/trekList";
import type { TrekListWords } from "../lib/trekListWords";
import { clearTrekList } from "./showTrekList";
import { TrekListFilterFields } from "./TrekListFilterFields";
import type { TrekListIcons } from "./trekListIcons";
import { ACCENT_BUTTON, FOCUS, QUIET_BUTTON, TEXT_BUTTON } from "./trekListStyles";
import { useTrekListSheet } from "./useTrekListSheet";

type TrekListSidebarProps = {
  id: string;
  items: readonly TrekListItem[];
  filters: TrekListFilters;
  shownCount: number;
  words: TrekListWords;
  icons: TrekListIcons;
  /** Under the filters on a laptop: "Not sure which trek?". */
  help: ReactNode;
  /** Phones and tablets: the filters are a sheet over the treks. */
  isOpen: boolean;
  onClose: () => void;
};

const SHEET = "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-[110] max-lg:max-h-[86dvh] max-lg:overflow-y-auto max-lg:overscroll-contain max-lg:rounded-t-[22px] max-lg:bg-white";
// Shown at once, so focus can move in; hidden only once it has slid away.
const OPEN = "max-lg:motion-safe:[transition:translate_280ms_ease-out,visibility_0s]";
const CLOSED = "max-lg:invisible max-lg:translate-y-[105%] max-lg:motion-safe:[transition:translate_280ms_ease-in,visibility_0s_linear_280ms]";

// Stays beside the treks while they scroll by, as on Travel To Nepal: no scroll area of its own.
const STICKY = "lg:sticky lg:top-4";

/** The filters: beside the treks on a laptop, a sheet from the bottom on phones and tablets. */
export const TrekListSidebar = ({ id, items, filters, shownCount, words, icons, help, isOpen, onClose }: TrekListSidebarProps) => {
  const { sheet, firstFocus } = useTrekListSheet(isOpen, onClose);
  return (
    <div className={`print:hidden ${STICKY}`}>
      <div aria-hidden="true" onClick={onClose} className={`fixed inset-0 z-[100] bg-black/50 motion-safe:transition-[opacity,visibility] motion-safe:duration-280 lg:hidden ${isOpen ? "" : "invisible opacity-0"}`} />
      <aside ref={sheet} id={id} aria-label={words.filters} role={isOpen ? "dialog" : undefined} aria-modal={isOpen || undefined} className={`${SHEET} ${isOpen ? OPEN : CLOSED}`}>
        <div className="overflow-hidden bg-white lg:rounded-(--tl-radius) lg:border lg:border-solid lg:border-(--tl-line)">
          <div className="flex items-center justify-between border-0 border-b border-solid border-(--tl-line) px-4.5 py-3.5">
            <h2 className="m-0 inline-flex items-center gap-2 text-xl! leading-7!">
              <span className="inline-flex text-(--tl-accent)">{icons.filters}</span>
              {words.filters}
            </h2>
            <div className="flex items-center gap-3">
              <button type="button" onClick={clearTrekList} className={TEXT_BUTTON}>
                {words.clearAll}
              </button>
              <button
                ref={firstFocus}
                type="button"
                onClick={onClose}
                aria-label={words.closeFilters}
                className={`inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-(--tl-tint) text-(--tl-ink) lg:hidden ${FOCUS}`}
              >
                {icons.close}
              </button>
            </div>
          </div>
          <TrekListFilterFields items={items} filters={filters} words={words} />
        </div>
        <div className="sticky bottom-0 flex gap-2.5 border-0 border-t border-solid border-(--tl-line) bg-white px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] lg:hidden">
          <button type="button" onClick={clearTrekList} className={`${QUIET_BUTTON} min-h-12 px-4`}>
            {words.clearAll}
          </button>
          <button type="button" onClick={onClose} className={`${ACCENT_BUTTON} min-h-12 flex-1 px-4`}>
            {words.show(shownCount)}
          </button>
        </div>
        <div className="mt-3.5 max-lg:hidden">{help}</div>
      </aside>
    </div>
  );
};
