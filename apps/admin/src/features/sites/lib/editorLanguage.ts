import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { listSites } from "../services/sitesRepository";
import { isExtraLanguage, languagesOf } from "./siteLanguages";

/**
 * The language a Server Action saves in, checked on the server: the one the editor was opened in (bound into the action)
 * when the website offers it. Null for anything else, so a forged language never reaches the database.
 */
export const checkEditorLanguage = async (siteId: string, language: SiteLanguage): Promise<{ language: SiteLanguage; isExtra: boolean } | null> => {
  const site = (await listSites()).find((item) => item.id === siteId);
  if (!site || !languagesOf(site).includes(language)) return null;
  return { language, isExtra: isExtraLanguage(site, language) };
};
