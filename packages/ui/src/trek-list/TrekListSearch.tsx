"use client";

import { useEffect, useId, useRef } from "react";

import { parseTrekListFilters } from "../lib/trekList";
import { TREK_LIST_WORDS } from "../lib/trekListWords";
import type { TrekListLanguage } from "../lib/trekListWords";
import { TREK_LIST_ID, changeTrekList } from "./showTrekList";
import type { TrekListIcons } from "./trekListIcons";
import { ACCENT_BUTTON } from "./trekListStyles";

export type TrekListSearchProps = {
  /** The address's query ("" while the page is built ahead). */
  search: string;
  language: TrekListLanguage;
  /** The Treks page's own address. */
  action: string;
  icons: Pick<TrekListIcons, "search" | "close">;
};

/**
 * The search at the top of a region website's Treks page: it searches the treks below it. A real form, so it works
 * before the page's script has loaded (`?q=`); afterwards the list follows each letter typed, and "Search" goes to it.
 */
export const TrekListSearch = ({ search, language, action, icons }: TrekListSearchProps) => {
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const words = TREK_LIST_WORDS[language];
  const { q } = parseTrekListFilters(search);

  // The field isn't controlled, so a fast typist never loses a letter while the address catches up; Back and "Clear
  // all" still update it.
  useEffect(() => {
    if (input.current && document.activeElement !== input.current) input.current.value = q;
  }, [q]);

  return (
    <form
      role="search"
      aria-label={words.searchLabel}
      action={action}
      onSubmit={(event) => {
        event.preventDefault();
        changeTrekList({ q: input.current?.value ?? "" });
        document.getElementById(TREK_LIST_ID)?.scrollIntoView();
      }}
      className="flex w-full max-w-140 items-center gap-1 rounded-(--tl-radius) bg-white p-1.5 text-(--tl-ink) shadow-[0_8px_24px_rgba(0,0,0,.18)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white"
    >
      <label htmlFor={id} className="sr-only">
        {words.searchLabel}
      </label>
      <span aria-hidden="true" className="inline-flex flex-none pl-2.5 text-(--tl-muted)">
        {icons.search}
      </span>
      <input
        ref={input}
        id={id}
        type="search"
        name="q"
        maxLength={100}
        defaultValue={q}
        placeholder={words.placeholder}
        autoComplete="off"
        onChange={(event) => changeTrekList({ q: event.target.value })}
        className="min-h-11 min-w-0 flex-1 border-0 bg-transparent px-1.5 font-[inherit] text-base text-(--tl-ink) outline-none placeholder:text-(--tl-muted) [&::-webkit-search-cancel-button]:hidden"
      />
      {q !== "" && (
        <button
          type="button"
          aria-label={words.clearSearch}
          onClick={() => {
            if (input.current) input.current.value = "";
            changeTrekList({ q: "" });
            input.current?.focus();
          }}
          className="inline-flex size-11 flex-none cursor-pointer items-center justify-center border-0 bg-transparent text-(--tl-muted) hover:text-(--tl-ink)"
        >
          {icons.close}
        </button>
      )}
      <button type="submit" className={`${ACCENT_BUTTON} min-h-11 flex-none px-4.5`}>
        {words.search}
      </button>
    </form>
  );
};
