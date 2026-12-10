import type { SiteLanguage } from "@ttn/config/siteLanguage";

/**
 * A page's versions as hreflang links: each language's address and x-default (the main language's, for visitors whose
 * language the website doesn't offer). `absoluteUrl` turns a path into the website's full address.
 */
export const hreflangUrls = (paths: Partial<Record<SiteLanguage, string>>, main: SiteLanguage, absoluteUrl: (path: string) => string): Record<string, string> => {
  const entries = Object.entries(paths).flatMap(([language, path]) => (path ? [[language, absoluteUrl(path)] as const] : []));
  const fallback = paths[main];
  return Object.fromEntries([...entries, ...(fallback ? [["x-default", absoluteUrl(fallback)] as const] : [])]);
};

/** A sitemap entry in one language; `key` names the page the same way in every language. */
export type LanguageEntry = { key: string; language: SiteLanguage; path: string; modified?: string };

/**
 * The sitemap's entries with each page's versions in the other languages as alternates, when it has any (Google asks
 * for each version to list all of them, itself too).
 */
export const withLanguageAlternates = (entries: readonly LanguageEntry[]) => {
  const versions = new Map<string, Partial<Record<SiteLanguage, string>>>();
  for (const { key, language, path } of entries) versions.set(key, { ...versions.get(key), [language]: path });
  return entries.map(({ key, path, modified }) => {
    const alternates = versions.get(key) ?? {};
    return Object.keys(alternates).length > 1 ? { path, modified, alternates } : { path, modified };
  });
};

/**
 * The page the language switch was clicked on: "from" (the menu's link adds the page's path when clicked), else the
 * Referer's path when it is this website's. Only ever looked up among the website's own addresses (`switchTarget`,
 * which takes "/about" and "/about/" as the same page), so it is kept as the browser had it.
 */
export const switchFromPath = (request: Request) => {
  const url = new URL(request.url);
  const from = url.searchParams.get("from");
  if (from) return from;
  const referer = request.headers.get("referer");
  if (!referer) return "/";
  try {
    const page = new URL(referer);
    return page.origin === url.origin ? page.pathname : "/";
  } catch {
    return "/";
  }
};
