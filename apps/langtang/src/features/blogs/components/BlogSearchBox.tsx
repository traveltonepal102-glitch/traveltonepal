"use client";

import { useEffect, useRef } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { routesOf } from "@/lib/routes";

import { BLOGS_WORDS } from "../blogsWords";

type BlogSearchBoxProps = { value: string; onSearch?: (q: string) => void };

/**
 * The search (design: Blog, the pill under the title): a real form, so it also works before the page's script has loaded
 * (it sends `?q=` to the list, which reads it); afterwards the list follows each letter typed, and "Search" takes the
 * reader down to it.
 */
export const BlogSearchBox = ({ value, onSearch }: BlogSearchBoxProps) => {
  const input = useRef<HTMLInputElement>(null);
  const language = useLanguage();
  const words = BLOGS_WORDS[language];

  // The field isn't controlled, so a fast typist never loses a letter while the address catches up; Back and
  // "Show all guides" still update it.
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
      className="flex w-full max-w-130 items-center gap-2 rounded-full border-[1.5px] border-solid border-line bg-snow p-1.5 focus-within:border-glacier-deep"
    >
      <label htmlFor="blog-search" className="flex min-w-0 flex-1 items-center gap-2.5 pl-3.5">
        <TrailIcon name="search" size={20} className="flex-none text-muted" />
        <span className="sr-only">{words.searchLabel}</span>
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
          className="min-h-11 min-w-0 flex-1 border-0 bg-transparent text-base text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
      </label>
      {value && (
        <button
          type="button"
          aria-label={words.clearSearch}
          onClick={() => {
            if (input.current) input.current.value = "";
            onSearch?.("");
            input.current?.focus();
          }}
          className="inline-flex size-11 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted hover:text-ink"
        >
          <TrailIcon name="close" size={18} />
        </button>
      )}
      <button type="submit" className="min-h-11 flex-none cursor-pointer rounded-full border-0 bg-night px-5 font-[inherit] font-bold text-snow hover:bg-night-raised">
        {words.search}
      </button>
    </form>
  );
};
