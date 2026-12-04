"use client";

import { useEffect, useRef } from "react";

import { creamButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { routesOf } from "@/lib/routes";

import { BLOGS_WORDS } from "../blogsWords";

type BlogSearchBoxProps = { value: string; onSearch?: (q: string) => void };

/**
 * The search on the charcoal top (design: Guides, "Search the guides"): a real form, so it also works before the page's
 * script has loaded (it sends `?q=` to the list, which reads it); afterwards the list follows each letter typed, and
 * "Search" takes the reader down to it.
 */
export const BlogSearchBox = ({ value, onSearch }: BlogSearchBoxProps) => {
  const input = useRef<HTMLInputElement>(null);
  const language = useLanguage();
  const words = BLOGS_WORDS[language];

  // The field isn't controlled, so a fast typist never loses a letter while the address catches up; Back and
  // "Clear search" still update it.
  useEffect(() => {
    if (input.current && document.activeElement !== input.current) input.current.value = value;
  }, [value]);

  return (
    <form
      role="search"
      aria-label={words.searchLabel}
      action={routesOf(language).blogs}
      onSubmit={(event) => {
        if (!onSearch) return;
        event.preventDefault();
        onSearch(input.current?.value ?? "");
        document.getElementById("blog-list")?.scrollIntoView();
      }}
      className="flex w-full flex-col gap-2"
    >
      <label htmlFor="blog-search" className="text-sm text-on-night-muted">
        {words.searchLabel}
      </label>
      <div className="flex gap-2">
        <span className="relative flex min-w-0 flex-1">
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
            className="min-h-13 w-full min-w-0 rounded-md border border-solid border-muted bg-night-raised py-0 pr-12 pl-4 font-[inherit] text-base text-on-night outline-none placeholder:text-on-night-muted focus-visible:border-on-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-night [&::-webkit-search-cancel-button]:hidden"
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
              className="absolute top-1 right-1 inline-flex size-11 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent text-on-night-muted hover:text-on-night"
            >
              <TrailIcon name="close" size={18} />
            </button>
          )}
        </span>
        <button type="submit" className={`${creamButton} min-h-13 flex-none`}>
          {words.search}
        </button>
      </div>
    </form>
  );
};
