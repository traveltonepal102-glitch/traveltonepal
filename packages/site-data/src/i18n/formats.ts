import { INTL_LOCALES } from "@ttn/config/siteLanguage";
import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";

/** Each currency's sign. */
const SIGNS: Record<SiteCurrency, string> = { USD: "$", EUR: "€" };

/** Day words per language ("1 day", "13 Tage"). */
const DAY_WORDS: Record<SiteLanguage, [one: string, many: string]> = { en: ["day", "days"], de: ["Tag", "Tage"] };

const NUMBERS = new Map<SiteLanguage, Intl.NumberFormat>();
const DATES = new Map<SiteLanguage, Intl.DateTimeFormat>();

/** Whole numbers as the language writes them: "5,106" in English, "5.106" in German. */
const number = (value: number, language: SiteLanguage) => {
  let format = NUMBERS.get(language);
  if (!format) {
    format = new Intl.NumberFormat(INTL_LOCALES[language]);
    NUMBERS.set(language, format);
  }
  return format.format(value);
};

/** Languages that write a currency's sign after the amount ("1.280 €"). */
const SIGN_AFTER: readonly SiteLanguage[] = ["de"];

/**
 * Numbers, days, dates and prices in a website's languages, defaulting to its main one. Prices are always the amount
 * typed in that currency, never converted.
 */
export const createFormats = (main: SiteLanguage) => ({
  /** 5106 → "5,106 m" ("5.106 m") */
  formatAltitude: (meters: number, language: SiteLanguage = main) => `${number(meters, language)} m`,
  /** 1 → "1 day", 13 → "13 days" ("1 Tag", "13 Tage") */
  formatDays: (days: number, language: SiteLanguage = main) => `${days} ${DAY_WORDS[language][days === 1 ? 0 : 1]}`,
  /** 1280 → "$1,280" ("1.280 $"); in euros "€1,280" ("1.280 €"). */
  formatUsd: (amount: number, language: SiteLanguage = main, currency: SiteCurrency = "USD") =>
    SIGN_AFTER.includes(language) ? `${number(amount, language)} ${SIGNS[currency]}` : `${SIGNS[currency]}${number(amount, language)}`,
  /** 1450 → "USD 1,450" ("EUR 1.450"). */
  formatUsdCode: (amount: number, language: SiteLanguage = main, currency: SiteCurrency = "USD") => `${currency} ${number(amount, language)}`,
  /** 1450 → "US$ 1,450" ("US$ 1.450"); in euros as the language writes them ("€1,450", "1.450 €"). */
  formatPrice: (amount: number, language: SiteLanguage = main, currency: SiteCurrency = "USD") =>
    currency === "USD"
      ? `US$ ${number(amount, language)}`
      : SIGN_AFTER.includes(language)
        ? `${number(amount, language)} ${SIGNS[currency]}`
        : `${SIGNS[currency]}${number(amount, language)}`,
  /** A range with one sign where the language writes it: "US$ 15–25", "15–25 €", "€15–25". */
  formatPriceRange: (min: number, max: number, language: SiteLanguage = main, currency: SiteCurrency = "USD") => {
    const range = `${number(min, language)}–${number(max, language)}`;
    if (currency === "USD") return `US$ ${range}`;
    return SIGN_AFTER.includes(language) ? `${range} ${SIGNS[currency]}` : `${SIGNS[currency]}${range}`;
  },
  /** "2026-10-25" → "Oct 25, 2026" ("25. Okt. 2026"). */
  formatDay: (day: string, language: SiteLanguage = main) => {
    let format = DATES.get(language);
    if (!format) {
      format = new Intl.DateTimeFormat(INTL_LOCALES[language], { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
      DATES.set(language, format);
    }
    return format.format(new Date(`${day}T00:00:00Z`));
  },
});
