"use client";

import { useWords } from "@/lib/i18n/useWords";

import { NAVIGATION_WORDS } from "./navigationWords";

/**
 * Covers the old page while the next one loads after a click: a white veil with a turning ring and "Loading the page…".
 * Drawn only in the browser, only while a page is loading (never in the server HTML, so crawlers read the page itself),
 * and it fades in only after 350 ms (globals.css, `.page-loading`), so a prefetched page, which comes at once, never
 * flashes it. With reduced motion the ring stands still.
 */
export const PageLoadingScreen = () => {
  const words = useWords(NAVIGATION_WORDS);
  return (
    <div role="status" aria-live="polite" className="page-loading">
      <span aria-hidden className="page-loading-ring" />
      <span className="text-[15px] font-semibold text-ink">{words.loading}</span>
    </div>
  );
};
