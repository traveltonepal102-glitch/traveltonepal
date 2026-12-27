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

const ROUTE_ALIASES = WEBSITE_LANGUAGES.filter((language) => language !== MAIN_LANGUAGE).flatMap((language) => SITE_ROUTES.languageRouteAliases(language));

/**
 * The address the browser shows for a route path. A page is built ahead under its route folder ("/en/about",
 * "/de/about"), so `usePathname()` gives that path while the page is prerendered and the address shown ("/about",
 * "/de/ueber-uns") in the browser: a menu that marks the page it is on compares this, or the two differ when the page
 * hydrates. An address already shown is returned as it is.
 */
export const addressOfPath = (pathname: string) => {
  const main = `/${MAIN_LANGUAGE}`;
  if (pathname === main) return "/";
  if (pathname.startsWith(`${main}/`)) return pathname.slice(main.length);
  for (const { address, route } of ROUTE_ALIASES) {
    if (!route.endsWith("/:page")) {
      if (pathname === route) return address;
      continue;
    }
    // A later page of the blog list: "/de/blogs/page/2" → "/de/blog/seite/2".
    const routeStart = route.slice(0, -":page".length);
    if (pathname.startsWith(routeStart)) return `${address.slice(0, -":page".length)}${pathname.slice(routeStart.length)}`;
  }
  return pathname;
};
