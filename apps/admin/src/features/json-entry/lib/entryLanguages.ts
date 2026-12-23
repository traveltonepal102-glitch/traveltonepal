import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";

import { languageCurrencyOf, languagesOf } from "@/features/sites/lib/siteLanguages";
import type { Site } from "@/features/sites/types";

/** A language the JSON may be written in, with the currency its prices are typed in. */
export type EntryLanguage = { language: SiteLanguage; currency: SiteCurrency };

/** The website's languages, the main one first, each with the currency its prices are typed in. */
export const entryLanguagesOf = (site: Site): EntryLanguage[] => languagesOf(site).map((language) => ({ language, currency: languageCurrencyOf(site, language) }));
