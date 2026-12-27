import { createSiteRoutes } from "@ttn/site-data/i18n/siteRoutes";

import { MAIN_LANGUAGE, WEBSITE_LANGUAGES } from "./languages";

/**
 * This website's addresses in each language, from the shared language base (flat: a trek or a blog is directly under the
 * root): the shared fixed pages follow `@ttn/config/sitePagePaths`, which the admin reads too (German: /ueber-uns,
 * /kontakt, /blog, /blog/seite/2…; English: /en/about, /en/contact, /en/blogs…), plus the page Brevo sends a new
 * subscriber to after they confirm (noindex). The route folders under `app/[lang]` are named in German, so
 * next.config.ts rewrites the English words to them (/en/about → /en/ueber-uns).
 */
export const SITE_ROUTES = createSiteRoutes({
  main: MAIN_LANGUAGE,
  languages: WEBSITE_LANGUAGES,
  extraPaths: {
    treks: { de: "/treks", en: "/treks" },
    newsletterConfirmed: { de: "/newsletter/bestaetigt", en: "/newsletter/confirmed" },
  },
  routeLanguage: "de",
});

export const { routesOf, languagePrefix, blogsPagePath, pagePath } = SITE_ROUTES;

export type SiteRoutes = ReturnType<typeof routesOf>;

/** The main language's addresses (for code that has no language: route handlers, tests). */
export const ROUTES = routesOf(MAIN_LANGUAGE);
