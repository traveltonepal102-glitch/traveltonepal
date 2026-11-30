import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";

import type { SiteKind } from "@/lib/supabase/database.types";

/** One website of the network; `id` is its SITE_ID. */
export type Site = {
  id: string;
  kind: SiteKind;
  regionId: string | null;
  name: string;
  /** e.g. "https://manaslutrek.com"; null until the domain is set up. */
  url: string | null;
  isLive: boolean;
  /** A region site's main trek, shown as its Home (Pages › Home); null until one is picked, and for the main site. */
  homeTrekId: string | null;
  position: number;
  /** The language its content is typed in and its currency for prices; fixed once the site is live. */
  language: SiteLanguage;
  /** Languages offered besides the main one, each at /<language>/… (2026-11-29); a live site keeps the ones it has. */
  extraLanguages: SiteLanguage[];
  currency: SiteCurrency;
  /** Each extra language's currency (2026-11-30: prices are typed in each); a language not listed uses `currency`. */
  languageCurrencies: Partial<Record<SiteLanguage, SiteCurrency>>;
};

/** A site's edit form. The id and region never change; the main site is always live. */
export type EditSiteValues = {
  name: string;
  /** "" until the domain is set up. */
  url: string;
  isLive: boolean;
  /** Sent only while the site isn't live (a live site's language and currency never change). */
  language?: SiteLanguage;
  currency?: SiteCurrency;
  /** The other languages ticked (never the main one: the save leaves it out); none for "One language". */
  extraLanguages: SiteLanguage[];
  /** The currency chosen for each of them. */
  languageCurrencies: Partial<Record<SiteLanguage, SiteCurrency>>;
};

/** The "Add a site" form. A new site is always a region site and starts as a draft. */
export type NewSiteValues = {
  name: string;
  id: string;
  regionId: string;
  /** "" until the domain is set up. */
  url: string;
  language: SiteLanguage;
  currency: SiteCurrency;
};
