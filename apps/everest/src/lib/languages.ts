import { SITE_CODE_LANGUAGES } from "@ttn/config/sites";
import { createSiteLanguages } from "@ttn/site-data/i18n/siteLanguages";

import { SITE_ID } from "./site";

/**
 * This website's languages (several languages on one website, 2026-11-30), from the shared language base
 * (`@ttn/site-data/i18n`): German is the main one, with addresses without a prefix ("/ueber-uns", rewritten to the
 * `[lang]` routes in next.config.ts); each other language lives under its own folder ("/en/…"). The languages are the
 * ones this website's code has words for (`SITE_CODE_LANGUAGES` in @ttn/config/sites); a page shows in one once the
 * admin offers it in Sites and the page's text in it is published.
 */
export const { MAIN_LANGUAGE, WEBSITE_LANGUAGES, isWebsiteLanguage, languageParams, languageOfPath, readLanguagesFor, pickLanguage } = createSiteLanguages({
  main: "de",
  languages: SITE_CODE_LANGUAGES[SITE_ID] ?? ["de"],
});
