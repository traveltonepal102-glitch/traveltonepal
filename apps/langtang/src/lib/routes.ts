import { createSiteRoutes } from "@ttn/site-data/i18n/siteRoutes";

import { MAIN_LANGUAGE, WEBSITE_LANGUAGES } from "./languages";

/**
 * This website's addresses in each language, each ending with "/" ("/about/", "/de/ueber-uns/"), from the shared
 * language base: the shared fixed pages follow `@ttn/config/sitePagePaths` (/ueber-uns, /kontakt, /blog…), plus its own Treks page (decided 2026-11-27) and the
 * booking request (three steps, then WhatsApp or email; nothing is stored). next.config.ts rewrites the other
 * languages' words to the `[lang]` routes, named in English.
 */
export const SITE_ROUTES = createSiteRoutes({
  main: MAIN_LANGUAGE,
  languages: WEBSITE_LANGUAGES,
  extraPaths: {
    treks: { en: "/treks", de: "/treks" },
    book: { en: "/book", de: "/buchen" },
  },
  // Addresses end with "/" (decided 2026-12-10), as on the WordPress website this one replaces on treklangtang.com, so
  // every address Google knows stays the same; next.config.ts has `trailingSlash: true` to match.
  trailingSlash: true,
});

export const { routesOf, languagePrefix, blogsPagePath, pagePath, sitePath } = SITE_ROUTES;

export type SiteRoutes = ReturnType<typeof routesOf>;

/** The main language's addresses (for code that has no language: the sitemap's main entries, tests). */
export const ROUTES = routesOf(MAIN_LANGUAGE);
