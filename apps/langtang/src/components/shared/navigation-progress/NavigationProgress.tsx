"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { PageLoadingScreen } from "./PageLoadingScreen";
import { startsPageChange } from "./pageChange";

/** The bar goes away after this even if no new page came (a link that led back here): it never stays for good. */
const GIVE_UP_MS = 30_000;

const toLinkClick = (event: MouseEvent, link: HTMLAnchorElement) => ({
  button: event.button,
  hasModifier: event.metaKey || event.ctrlKey || event.shiftKey || event.altKey,
  isTakenOver: event.defaultPrevented,
  href: link.href,
  target: link.target,
  isDownload: link.hasAttribute("download"),
});

/**
 * From the click on a link until the next page is on screen: a thin bar along the top of the window after 150 ms, and
 * the loading screen over the old page after 350 ms (globals.css), so a prefetched page, which comes at once, flashes
 * neither. The pages have no `loading.tsx` skeleton (it hid the page from crawlers, see CLAUDE.md), so without them a
 * slow page looked as if the click did nothing. Only an empty `<div>` is in the HTML.
 */
export const NavigationProgress = () => {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const [shownPath, setShownPath] = useState(pathname);

  // The new page is on screen: the bar finishes.
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setIsLoading(false);
  }

  useEffect(() => {
    const startOnLinkClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      if (startsPageChange(toLinkClick(event, link), new URL(window.location.href))) setIsLoading(true);
    };
    const stop = () => setIsLoading(false);
    // On window, bubbling: React listens on the document, so by now Next's <Link> has taken the click over (or not).
    window.addEventListener("click", startOnLinkClick);
    window.addEventListener("popstate", stop);
    return () => {
      window.removeEventListener("click", startOnLinkClick);
      window.removeEventListener("popstate", stop);
    };
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const timer = window.setTimeout(() => setIsLoading(false), GIVE_UP_MS);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  return (
    <>
      <div aria-hidden className="nav-progress" data-loading={isLoading || undefined} />
      {isLoading && <PageLoadingScreen />}
    </>
  );
};
