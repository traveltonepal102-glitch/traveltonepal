import { createSiteRoutes } from "@ttn/site-data/i18n/siteRoutes";

import { MAIN_LANGUAGE, WEBSITE_LANGUAGES } from "./languages";

/**
 * This website's addresses in each language, from the shared language base (flat: a trek or a travel guide is directly
 * under the root): the shared fixed pages follow `@ttn/config/sitePagePaths` (/about, /contact, /blogs…; in German
 * /ueber-uns, /kontakt, /blog…). next.config.ts rewrites the other languages' words to the `[lang]` routes, named in English.
 */
export const SITE_ROUTES = createSiteRoutes({ main: MAIN_LANGUAGE, languages: WEBSITE_LANGUAGES, extraPaths: { treks: { en: "/treks", de: "/treks" } } });

export const { routesOf, languagePrefix, blogsPagePath, pagePath } = SITE_ROUTES;

export type SiteRoutes = ReturnType<typeof routesOf>;

/** The main language's addresses (for code that has no language: route handlers, tests). */
export const ROUTES = routesOf(MAIN_LANGUAGE);

/**
 * The main slug of the blog post with the latest news from the Manaslu trails, linked from the menu as "Manaslu
 * Updates": a blog like any other, so its address in a language is the post's own there (else the main language's).
 */
export const UPDATES_SLUG = "manaslu-trek-latest-update-news";
