import type { SiteLanguage } from "./siteLanguage";

/** The main site's id (traveltonepal.com). Region sites are rows in the database's sites table. */
export const MAIN_SITE_ID = "ttn";

/** A site's id, as in the sites table: lowercase letters and digits, with single hyphens between them. */
export const SITE_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * The request header a website's database client sends to say which website is asking: the web_ views return only that
 * website's rows (public.web_site_id()). No header means the main site.
 */
export const SITE_ID_HEADER = "x-site-id";

/**
 * The languages each website's code has words for (2026-11-30): its `app/[lang]` routes, its word lists
 * (`defineWords`) and its addresses cover exactly these, main language first. Only these may be turned on for it in the
 * admin's Sites; a website not listed is built for one language (its main one, in Sites) and would break on a page in
 * two. A website joins once its app is built for languages (as Trek Langtang's); a new language (French…) joins a
 * website once its word lists are filled in that language (the type check names each one missing).
 */
export const SITE_CODE_LANGUAGES: Readonly<Record<string, readonly SiteLanguage[]>> = {
  langtang: ["en", "de"],
  narphu: ["en", "de"],
  manaslu: ["en", "de"],
  mardi: ["en", "de"],
  annapurna: ["de", "en"],
  everest: ["de", "en"],
  // English and German (2026-12-04): German shows once a Super admin offers it in Sites.
  tamang: ["en", "de"],
  // English and German (2026-12-07): German shows once a Super admin offers it in Sites.
  kanchenjunga: ["en", "de"],
};

/** The languages a website's code can show; null for a website built for one language. */
export const codeLanguagesOf = (siteId: string): readonly SiteLanguage[] | null => SITE_CODE_LANGUAGES[siteId] ?? null;

/** True for a website whose code shows several languages. */
export const canHaveSeveralLanguages = (siteId: string) => (SITE_CODE_LANGUAGES[siteId]?.length ?? 0) > 1;
