import { createSiteRoutes } from "@ttn/site-data/i18n/siteRoutes";

import { MAIN_LANGUAGE, WEBSITE_LANGUAGES } from "./languages";

/**
 * This website's addresses in each language, from the shared language base (flat: a trek or a travel guide is directly
 * under the root): the shared fixed pages follow `@ttn/config/sitePagePaths` (/ueber-uns, /kontakt, /blog…), plus the
 * page Brevo sends a new subscriber to after they confirm (noindex). next.config.ts rewrites the other languages' words
 * to the `[lang]` routes, named in English.
 */
export const SITE_ROUTES = createSiteRoutes({
  main: MAIN_LANGUAGE,
  languages: WEBSITE_LANGUAGES,
  extraPaths: {
    treks: { en: "/treks", de: "/treks" },
    newsletterConfirmed: { en: "/newsletter/confirmed", de: "/newsletter/confirmed" },
  },
});

export const { routesOf, languagePrefix, blogsPagePath, pagePath } = SITE_ROUTES;

export type SiteRoutes = ReturnType<typeof routesOf>;

/** The main language's addresses (for code that has no language: the sitemap's main entries, tests). */
export const ROUTES = routesOf(MAIN_LANGUAGE);
