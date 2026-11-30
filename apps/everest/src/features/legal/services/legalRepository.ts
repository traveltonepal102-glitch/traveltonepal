import "server-only";

import { getSitePageRow } from "@/features/site-pages/services/sitePagesRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { toLegalDoc } from "../legalRows";
import type { LegalDoc, LegalSlug } from "../types";

/** A legal page from Pages › Legal pages in the page's language, with the company details from Site settings. Throws on a database error. */
export const getLegalDoc = async (slug: LegalSlug): Promise<LegalDoc> => {
  const [row, settings] = await Promise.all([getSitePageRow(slug), getSiteSettings(await currentLanguage())]);
  return toLegalDoc(slug, row, settings);
};
