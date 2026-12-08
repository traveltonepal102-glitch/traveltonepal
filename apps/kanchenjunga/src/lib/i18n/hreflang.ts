import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { hreflangUrls as sharedHreflangUrls } from "@ttn/site-data/i18n/languageLinks";

import { MAIN_LANGUAGE } from "../languages";
import { absoluteUrl } from "../site";

/** A page's versions as hreflang links with x-default (the main language's), at this website's address. */
export const hreflangUrls = (paths: Partial<Record<SiteLanguage, string>>) => sharedHreflangUrls(paths, MAIN_LANGUAGE, absoluteUrl);
