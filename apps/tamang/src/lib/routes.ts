import { createSiteRoutes } from "@ttn/site-data/i18n/siteRoutes";

import { MAIN_LANGUAGE, WEBSITE_LANGUAGES } from "./languages";

/**
 * This website's addresses, from the shared language base: the shared fixed pages of `@ttn/config/sitePagePaths`
 * (/about, /contact, /blogs, the legal pages). No Treks list or booking page (the design has neither, decided
 * 2026-12-04): "Enquire" opens the Contact page with the trek, group and date filled in.
 */
export const SITE_ROUTES = createSiteRoutes({ main: MAIN_LANGUAGE, languages: WEBSITE_LANGUAGES, extraPaths: { treks: { en: "/treks", de: "/treks" } } });

export const { routesOf, languagePrefix, blogsPagePath, pagePath } = SITE_ROUTES;

export type SiteRoutes = ReturnType<typeof routesOf>;

/** The main language's addresses (for code that has no language: the sitemap's main entries, tests). */
export const ROUTES = routesOf(MAIN_LANGUAGE);
