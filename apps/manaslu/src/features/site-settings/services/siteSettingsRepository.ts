import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl } from "@/env";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { MAIN_LANGUAGE } from "@/lib/languages";

import { toSiteSettings } from "../siteSettingsRows";
import type { SiteSettings } from "../types";

/**
 * The website's details (every page shows them), with the office hours and the scans' image texts in `language` (the
 * page's; route handlers, which have no language, take the main one). Cached per language and refreshed when the admin
 * saves them; throws when the database can't be read.
 */
export const getSiteSettings = async (language: SiteLanguage = MAIN_LANGUAGE): Promise<SiteSettings> => {
  "use cache";
  cacheTag(CACHE_TAGS.settings);
  cacheLife(DATABASE_CACHE_LIFE);

  const { data, error } = await createDatabaseClient().from("web_site_settings").select("*").single();
  if (error) throw new Error(`Could not load the website's settings: ${error.message}`);
  return toSiteSettings(data, new Date(), photosPublicBaseUrl, language);
};
