"use client";

import type { ReactNode } from "react";
import { useId, useState } from "react";

import { filterTrekList, parseTrekListFilters } from "../lib/trekList";
import type { TrekListItem } from "../lib/trekList";
import { activeTrekListFilters, trekListOptions } from "../lib/trekListOptions";
import { TREK_LIST_WORDS } from "../lib/trekListWords";
import type { TrekListLanguage } from "../lib/trekListWords";
import { TREK_LIST_ID, clearTrekList } from "./showTrekList";
import { TrekListChips } from "./TrekListChips";
import type { TrekListIcons } from "./trekListIcons";
import { TrekListShortcuts } from "./TrekListShortcuts";
import { TrekListSidebar } from "./TrekListSidebar";
import { QUIET_BUTTON } from "./trekListStyles";
import { TrekListToolbar } from "./TrekListToolbar";

export type TrekListResultsProps = {
  items: readonly TrekListItem[];
  /** Each trek's card by its item's `id` (drawn on the server). */
  cards: Readonly<Record<string, ReactNode>>;
  icons: TrekListIcons;
  /** "Not sure which trek?", under the filters (under the cards on a phone). */
  help: ReactNode;
  /** The address's query ("" while the page is built ahead: every trek). */
  search: string;
  language: TrekListLanguage;
};

/**
 * Every trek of a region website, laid out as Travel To Nepal's Treks page (decided 2026-12-27): quick filters across
 * the page, then the filters on the left and the cards, two across, on the right.
 */
export const TrekListResults = ({ items, cards, icons, help, search, language }: TrekListResultsProps) => {
  const sidebarId = useId();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const words = TREK_LIST_WORDS[language];
  const filters = parseTrekListFilters(search);
  const { shortcuts, sorts } = trekListOptions(items);
  const shown = filterTrekList(items, filters);

  return (
    <>
      {(shortcuts.length > 0 || filters.shortcut) && <TrekListShortcuts offered={shortcuts} active={filters.shortcut} words={words} icons={icons} />}
      <section id={TREK_LIST_ID} aria-labelledby="trek-list-h" className="scroll-mt-4 bg-(--tl-page) pt-7 pb-14">
        <h2 id="trek-list-h" className="sr-only">
          {words.heading}
        </h2>
        <div className="wrap gap-7 lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
          <TrekListSidebar
            id={sidebarId}
            items={items}
            filters={filters}
            shownCount={shown.length}
            words={words}
            icons={icons}
            help={help}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
          <div className="flex min-w-0 flex-col gap-4">
            <TrekListToolbar
              shownCount={shown.length}
              activeCount={activeTrekListFilters(filters)}
              sort={filters.sort}
              sorts={sorts}
              words={words}
              icons={icons}
              sidebarId={sidebarId}
              isSidebarOpen={isSidebarOpen}
              onOpenSidebar={() => setIsSidebarOpen(true)}
            />
            <TrekListChips items={items} filters={filters} words={words} icons={icons} />
            {shown.length > 0 ? (
              <ul className="m-0 grid list-none gap-4.5 p-0 md:grid-cols-2">
                {shown.map((item) => (
                  <li key={item.id} className="min-w-0">
                    {cards[item.id]}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center gap-2.5 rounded-(--tl-radius) border border-dashed border-(--tl-field) bg-white px-6 py-10 text-center">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-(--tl-tint) text-(--tl-accent)">{icons.search}</span>
                <h3 className="m-0 text-xl! leading-snug!">{words.noMatch}</h3>
                <p className="m-0 max-w-105">{words.noMatchHint}</p>
                <button type="button" onClick={clearTrekList} className={`${QUIET_BUTTON} mt-1 min-h-11 px-4`}>
                  {words.clearAll}
                </button>
              </div>
            )}
            <div className="mt-1 lg:hidden">{help}</div>
          </div>
        </div>
      </section>
    </>
  );
};
