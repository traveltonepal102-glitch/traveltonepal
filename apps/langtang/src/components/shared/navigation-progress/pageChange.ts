import { EMAIL_PATH, REVIEW_PATH, WHATSAPP_PATH } from "@ttn/config/contact";

/** This website's addresses that answer with a redirect, never a page: a click on one opens another app or website. */
const NOT_PAGES = [WHATSAPP_PATH, EMAIL_PATH, REVIEW_PATH, "/language", "/api"];

export type LinkClick = {
  /** The mouse button: 0 is the main one. */
  button: number;
  /** Ctrl, ⌘, Shift or Alt held: the browser opens the link in a new tab or window. */
  hasModifier: boolean;
  /** Next's `<Link>` takes the click over (preventDefault) and loads the page itself; a plain `<a>` leaves it to the browser. */
  isTakenOver: boolean;
  /** The link's whole address (`a.href`). */
  href: string;
  /** The link's `target` ("" when it has none). */
  target: string;
  isDownload: boolean;
};

const withoutEndSlash = (path: string): string => (path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path);

const toUrl = (href: string, base: URL): URL | null => {
  try {
    return new URL(href, base);
  } catch {
    return null;
  }
};

/**
 * Whether a click on a link starts loading another page of this website in this tab (NavigationProgress shows its bar
 * then). Only clicks Next's `<Link>` took over count, and only to another path: a link to the page itself, to a place on
 * it ("#itinerary") or to the same page with other search words changes no route, so the bar would never finish.
 */
export const startsPageChange = (click: LinkClick, current: URL): boolean => {
  if (click.button !== 0 || click.hasModifier || !click.isTakenOver) return false;
  if (click.isDownload || (click.target !== "" && click.target !== "_self")) return false;

  const next = toUrl(click.href, current);
  if (!next || next.origin !== current.origin) return false;

  const path = withoutEndSlash(next.pathname);
  if (NOT_PAGES.some((page) => path === page || path.startsWith(`${page}/`))) return false;
  return path !== withoutEndSlash(current.pathname);
};
