import { redirectPathKey } from "@ttn/config/redirectPaths";

const WHOLE_ADDRESS = /^https?:\/\//i;

/** "www.treklangtang.com" and "treklangtang.com" are the same website. */
const hostOf = (host: string) => host.toLowerCase().replace(/^www\./, "");

const parseUrl = (address: string) => {
  try {
    return new URL(address);
  } catch {
    return null;
  }
};

/**
 * The old address as typed, kept as the websites look it up: a path ("/Home-Page/") or the old page's whole address
 * ("https://treklangtang.com/home-page/?x=1") becomes "/home-page". "" when nothing is typed; an address that can't be
 * read stays as typed (the form then says what is wrong).
 */
export const toOldPath = (input: string) => {
  const typed = input.trim();
  if (!typed) return "";
  if (!WHOLE_ADDRESS.test(typed)) return redirectPathKey(typed);
  const url = parseUrl(typed);
  return url ? redirectPathKey(url.pathname) : typed;
};

/**
 * Where it leads, as typed. A whole address of the website itself ("https://www.treklangtang.com/treks") becomes its
 * path ("/treks"), so the redirect stays on whichever address the visitor came to; anything else stays as typed.
 */
export const toTarget = (input: string, websiteUrl: string | null) => {
  const typed = input.trim();
  if (!WHOLE_ADDRESS.test(typed) || !websiteUrl) return typed;
  const url = parseUrl(typed);
  const website = parseUrl(websiteUrl);
  if (!url || !website || hostOf(url.host) !== hostOf(website.host)) return typed;
  return `${url.pathname}${url.search}${url.hash}`;
};

/**
 * The first redirect that leads back to itself through the list ("/a" → "/b" → "/a"), or null. Visitors would go round
 * in circles, so the form refuses it; a chain without a circle is fine (the websites follow it in one step).
 */
export const findCircle = (redirects: readonly { fromPath: string; toPath: string }[]): number | null => {
  const indexByPath = new Map(redirects.map((redirect, index) => [redirect.fromPath, index]));
  const nextOf = (index: number) => {
    const target = redirects[index]?.toPath ?? "";
    return target.startsWith("/") ? indexByPath.get(redirectPathKey(target)) : undefined;
  };

  for (let start = 0; start < redirects.length; start += 1) {
    const seen = new Set<number>();
    for (let index = nextOf(start); index !== undefined && !seen.has(index); index = nextOf(index)) {
      if (index === start) return start;
      seen.add(index);
    }
  }
  return null;
};
