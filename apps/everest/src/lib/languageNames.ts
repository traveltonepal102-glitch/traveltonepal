import type { SiteLanguage } from "@ttn/config/siteLanguage";

/**
 * Languages are typed in the admin as names (often in English: "English", "Japanese"), shared by every website. A German
 * page shows them in German, an English page in English; a name neither knows is shown as typed.
 */
const NAMES: Record<string, Record<SiteLanguage, string>> = {
  chinese: { de: "Chinesisch", en: "Chinese" },
  dutch: { de: "Niederländisch", en: "Dutch" },
  english: { de: "Englisch", en: "English" },
  french: { de: "Französisch", en: "French" },
  german: { de: "Deutsch", en: "German" },
  hebrew: { de: "Hebräisch", en: "Hebrew" },
  hindi: { de: "Hindi", en: "Hindi" },
  italian: { de: "Italienisch", en: "Italian" },
  japanese: { de: "Japanisch", en: "Japanese" },
  korean: { de: "Koreanisch", en: "Korean" },
  nepali: { de: "Nepali", en: "Nepali" },
  polish: { de: "Polnisch", en: "Polish" },
  portuguese: { de: "Portugiesisch", en: "Portuguese" },
  russian: { de: "Russisch", en: "Russian" },
  sherpa: { de: "Sherpa", en: "Sherpa" },
  spanish: { de: "Spanisch", en: "Spanish" },
  tibetan: { de: "Tibetisch", en: "Tibetan" },
};

/** "Japanese" → "Japanisch" (German) or "Japanese" (English); "Gurung" (unknown) stays "Gurung". */
export const languageName = (name: string, language: SiteLanguage) => NAMES[name.trim().toLowerCase()]?.[language] ?? name.trim();
