import type { SiteLanguage } from "@ttn/config/siteLanguage";

/** "12 Apr 2027" in English, "12. Apr. 2027" in German: how the enquiry message writes a day. */
const DAY_FORMATS: Record<SiteLanguage, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
  de: new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
};

/** "2027-04-12" → "12 Apr 2027" ("12. Apr. 2027"): a calendar day, the same for every visitor; what was typed when it isn't a day. */
export const formatBookingDate = (date: string, language: SiteLanguage) => {
  const day = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(day.getTime()) ? date : DAY_FORMATS[language].format(day);
};
