"use client";

import { useEffect, useRef } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useRoutes } from "@/lib/i18n/useLanguage";
import { useWords } from "@/lib/i18n/useWords";

import { BLOGS_WORDS } from "../blogsWords";

type BlogSearchBoxProps = { value: string; onSearch?: (q: string) => void };

/**
 * The search on the charcoal top (design: a white pill and a red "Search"): a real form, so it also works before the
 * page's script has loaded; afterwards the list follows each letter typed, and the button only confirms it.
 */
export const BlogSearchBox = ({ value, onSearch }: BlogSearchBoxProps) => {
  const input = useRef<HTMLInputElement>(null);
  const routes = useRoutes();
  const words = useWords(BLOGS_WORDS);

  // The field isn't controlled, so a fast typist never loses a letter while the address catches up; Back and links still update it.
  useEffect(() => {
    if (input.current && document.activeElement !== input.current) input.current.value = value;
  }, [value]);

  return (
    <form
      role="search"
      action={routes.blogs}
      onSubmit={(event) => {
        if (!onSearch) return;
        event.preventDefault();
        onSearch(input.current?.value ?? "");
      }}
      className="mt-9 flex max-w-160 gap-2.5"
    >
      <div className="relative min-w-0 flex-1">
        <label htmlFor="blog-search" className="sr-only">
          {words.searchLabel}
        </label>
        <TrailIcon name="search" size={20} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
        <input
          ref={input}
          id="blog-search"
          type="search"
          name="q"
          maxLength={100}
          defaultValue={value}
          placeholder={words.searchPlaceholder}
          autoComplete="off"
          onChange={(event) => onSearch?.(event.target.value)}
          className="min-h-14 w-full rounded-full border-0 bg-white pr-12 pl-12 text-[17px] text-charcoal placeholder:text-muted focus-visible:outline-white [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button
            type="button"
            aria-label={words.clearSearch}
            onClick={() => {
              if (input.current) input.current.value = "";
              onSearch?.("");
              input.current?.focus();
            }}
            className="absolute top-1/2 right-1.5 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted hover:text-charcoal"
          >
            <TrailIcon name="close" size={18} />
          </button>
        )}
      </div>
      <button type="submit" className="inline-flex min-h-14 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-rhodo px-6 font-semibold text-white hover:bg-rhodo-deep focus-visible:outline-white max-sm:px-5">
        {words.searchButton}
      </button>
    </form>
  );
};
