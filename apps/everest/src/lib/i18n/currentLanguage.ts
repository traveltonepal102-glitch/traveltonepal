import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { lang } from "next/root-params";

import { isWebsiteLanguage, MAIN_LANGUAGE } from "../languages";
import { routesOf } from "../routes";

/**
 * The language of the page being rendered (the `[lang]` root parameter), for server components and cached reads: a
 * cached function that calls it is cached once per language (next/root-params). Not available in route handlers: the
 * sitemap and robots pass the language themselves.
 */
export const currentLanguage = async (): Promise<SiteLanguage> => {
  const value = await lang();
  return isWebsiteLanguage(value) ? value : MAIN_LANGUAGE;
};

/** The website's addresses in the page's language (server components; client ones use useRoutes). */
export const localRoutes = async () => routesOf(await currentLanguage());
