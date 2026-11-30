"use client";

import { useEffect, useRef } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { BLOGS_WORDS } from "../blogsWords";

/** `action`: the blog list in the page's language, where the form goes before the page's script has loaded. */
type BlogSearchBoxProps = { action: string; value: string; onSearch?: (q: string) => void };

/** The search: a real form, so it also works before the page's script has loaded; afterwards the list follows each letter typed. */
export const BlogSearchBox = ({ action, value, onSearch }: BlogSearchBoxProps) => {
  const input = useRef<HTMLInputElement>(null);
  const words = useWords(BLOGS_WORDS);

  // The field isn't controlled, so a fast typist never loses a letter while the address catches up; Back and links still update it.
  useEffect(() => {
    if (input.current && document.activeElement !== input.current) input.current.value = value;
  }, [value]);

  return (
    <form
      role="search"
      action={action}
      onSubmit={(event) => {
        if (!onSearch) return;
        event.preventDefault();
        onSearch(input.current?.value ?? "");
      }}
      className="relative w-full"
    >
      <label htmlFor="blog-search" className="sr-only">
        {words.searchLabel}
      </label>
      <TrailIcon name="search" size={18} className="pointer-events-none absolute top-3.5 left-3.5 text-label" />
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
        className="min-h-11.5 w-full rounded-full border border-solid border-control bg-snow pr-12 pl-10 text-base text-text placeholder:text-muted focus:border-forest focus:shadow-[0_0_0_3px_rgb(75_98_70/0.15)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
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
          className="absolute top-0.25 right-0.25 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted hover:text-ink"
        >
          <TrailIcon name="close" size={18} />
        </button>
      )}
    </form>
  );
};
