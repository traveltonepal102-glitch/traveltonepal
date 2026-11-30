import type { SiteLanguage } from "@ttn/config/siteLanguage";

/**
 * Regions are Travel To Nepal's and named in English ("Everest Region"); a German page writes them the German way
 * ("Everest-Region"), an English page as typed. A name without the word "Region" is shown as typed.
 */
export const regionName = (name: string, language: SiteLanguage) => (language === "de" ? name.trim().replace(/\s+region$/i, "-Region") : name.trim());
