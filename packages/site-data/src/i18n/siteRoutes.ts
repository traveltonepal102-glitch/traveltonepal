import { blogListPagePath, sitePagePaths } from "@ttn/config/sitePagePaths";
import type { SitePageKey } from "@ttn/config/sitePagePaths";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

/**
 * A multi-language website's addresses. The shared fixed pages follow `@ttn/config/sitePagePaths` in each language
 * (/ueber-uns, /kontakt, /blog…); `extraPaths` are the website's own pages in each language (Langtang: Treks, booking).
 * Route folders under `app/[lang]` are named in `routeLanguage`'s words, so another language's addresses are rewritten
 * to them in next.config (`languageRewrites`).
 */
export type SiteRoutesConfig<Extra extends string> = {
  main: SiteLanguage;
  languages: readonly SiteLanguage[];
  extraPaths: Readonly<Record<Extra, Readonly<Record<SiteLanguage, string>>>>;
  /** The language whose words name the route folders (default "en": /de/ueber-uns is served by /de/about). */
  routeLanguage?: SiteLanguage;
  /**
   * Every address ends with "/" ("/about/"), with `trailingSlash: true` in the website's next.config (Trek Langtang,
   * 2026-12-10: the WordPress website it replaces had them, so the addresses Google knows stay the same).
   */
  trailingSlash?: boolean;
};

/** "/about" → "/about/", keeping a query or anchor after it ("/book/?trek=…"); "/", a path ending in "/" and a file ("/sitemap.xml") stay as they are. */
export const withTrailingSlash = (path: string) => {
  const end = path.search(/[?#]/);
  const pathname = end === -1 ? path : path.slice(0, end);
  if (!pathname.startsWith("/") || pathname.endsWith("/") || /\.[^/]+$/.test(pathname)) return path;
  return `${pathname}/${path.slice(pathname.length)}`;
};

export const createSiteRoutes = <Extra extends string>({ main, languages, extraPaths, routeLanguage = "en", trailingSlash = false }: SiteRoutesConfig<Extra>) => {
  /** The folder of a language's pages: "" for the main language (no prefix), "/de" for German. */
  const languagePrefix = (language: SiteLanguage) => (language === main ? "" : `/${language}`);
  const extraKeys = Object.keys(extraPaths) as Extra[];
  /** An address as this website writes it: with its "/" at the end when it has them. */
  const sitePath = (path: string) => (trailingSlash ? withTrailingSlash(path) : path);

  /** This website's addresses in `language`. */
  const routesOf = (language: SiteLanguage) => {
    const prefix = languagePrefix(language);
    const pages = sitePagePaths(language);
    const fixed = Object.fromEntries((Object.keys(pages) as SitePageKey[]).map((key) => [key, sitePath(`${prefix}${pages[key]}`)])) as Record<SitePageKey, string>;
    const extras = Object.fromEntries(extraKeys.map((key) => [key, sitePath(`${prefix}${extraPaths[key][language]}`)])) as Record<Extra, string>;
    /** "/review" redirects to the "write a review" link in Site settings: the same in every language. */
    return { home: sitePath(prefix || "/"), ...fixed, ...extras, review: sitePath("/review") } as const;
  };

  /** A page of the blog list: the first is the list's own address, the rest have an address of their own. */
  const blogsPagePath = (page: number, language: SiteLanguage = main) => sitePath(`${languagePrefix(language)}${blogListPagePath(language, page)}`);

  /** A trek's or a travel guide's address in `language` (its slug in that language). */
  const pagePath = (slug: string, language: SiteLanguage = main) => sitePath(`${languagePrefix(language)}/${slug}`);

  /** Each other language's fixed-page addresses and the route folders that serve them: "/de/ueber-uns" → "/de/about". */
  const languageRouteAliases = (language: SiteLanguage) => {
    const prefix = languagePrefix(language);
    const routeWords = sitePagePaths(routeLanguage);
    const own = sitePagePaths(language);
    const fixed = (Object.keys(own) as SitePageKey[])
      .filter((key) => own[key] !== routeWords[key])
      .map((key) => ({ address: `${prefix}${own[key]}`, route: `${prefix}${routeWords[key]}` }));
    const extras = extraKeys
      .filter((key) => extraPaths[key][language] !== extraPaths[key][routeLanguage])
      .map((key) => ({ address: `${prefix}${extraPaths[key][language]}`, route: `${prefix}${extraPaths[key][routeLanguage]}` }));
    const listPages = {
      address: `${prefix}${blogListPagePath(language, 2).replace(/\/2$/, "")}`,
      route: `${prefix}${blogListPagePath(routeLanguage, 2).replace(/\/2$/, "")}`,
    };
    return [...fixed, ...extras, ...(listPages.address === listPages.route ? [] : [{ address: `${listPages.address}/:page`, route: `${listPages.route}/:page` }])];
  };

  return { languagePrefix, routesOf, blogsPagePath, pagePath, sitePath, languageRouteAliases, extraKeys, languages, main, trailingSlash };
};

export type SiteRoutes = ReturnType<typeof createSiteRoutes<string>>;

/**
 * next.config's language rules for a website under `app/[lang]`: the main language keeps its plain addresses (rewritten
 * to its route folder, after files so route handlers and public files come first) and its prefixed address moves to the
 * plain one; another language's own words (/de/ueber-uns) are rewritten to the route folders, whose own address there
 * (/de/about) moves to them. A rewrite, not a proxy: nothing runs per request and the pages stay built ahead.
 */
export const languageNextConfig = (routes: SiteRoutes) => {
  const others = routes.languages.filter((language) => language !== routes.main);
  const notPrefixed = others.map((language) => `${language}$|${language}/`).join("|");
  const aliases = others.flatMap((language) => routes.languageRouteAliases(language));
  // With addresses ending in "/", Next first moves "/about" to "/about/", so every rule below sees (and gives) that form.
  const end = (path: string) => (routes.trailingSlash ? `${path}/` : path);
  const mainFolder = routes.trailingSlash
    ? [
        { source: `/${routes.main}/`, destination: "/", permanent: true },
        { source: `/${routes.main}/:path+/`, destination: "/:path+/", permanent: true },
      ]
    : [
        { source: `/${routes.main}`, destination: "/", permanent: true },
        { source: `/${routes.main}/:path*`, destination: "/:path*", permanent: true },
      ];
  return {
    redirects: [...mainFolder, ...aliases.map(({ address, route }) => ({ source: end(route), destination: end(address), permanent: true }))],
    rewrites: [
      { source: "/", destination: `/${routes.main}` },
      ...aliases.map(({ address, route }) => ({ source: end(address), destination: end(route) })),
      { source: notPrefixed ? `/:path((?!${notPrefixed}).+)` : "/:path(.+)", destination: `/${routes.main}/:path` },
    ],
  };
};
