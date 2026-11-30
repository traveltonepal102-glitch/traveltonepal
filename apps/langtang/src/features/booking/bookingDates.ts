import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { addDays, isStartDateAllowed, lastStartDate } from "@/features/home/startDate";

import { BOOKING_WORDS } from "./bookingWords";

/** The days a start date may be: the trek page's picker's rules (today in Nepal to a year ahead). */
export const startDateLimits = (today: string) => ({ min: today, max: lastStartDate(today) });

export const isStartDateValid = isStartDateAllowed;

/** "12 Apr 2027" in English, "12. Apr. 2027" in German: how the booking pages and messages write a day. */
const DAY_FORMATS: Record<SiteLanguage, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
  de: new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
};

/** "2027-04-12" → "12 Apr 2027" ("12. Apr. 2027"): a calendar day, the same for every visitor. */
export const formatBookingDate = (date: string, language: SiteLanguage) => {
  const day = new Date(`${date}T00:00:00Z`);
  // A date field lets someone type a five-digit year, which isn't a date here: show what they typed.
  if (Number.isNaN(day.getTime())) return date;
  return DAY_FORMATS[language].format(day);
};

/** "12 Apr 2027 – 19 Apr 2027": the first and last day of a trek this many days long. */
export const tripDates = (startDate: string, days: number, language: SiteLanguage) =>
  `${formatBookingDate(startDate, language)} – ${formatBookingDate(addDays(startDate, Math.max(0, days - 1)), language)}`;

export type SeasonNote = { text: string; isWarning: boolean };

/** What the region's month ratings say about the start date's month; null without ratings or a valid date. */
export const seasonNote = (ratings: readonly MonthRating[], startDate: string, language: SiteLanguage): SeasonNote | null => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || ratings.length !== 12) return null;
  const rating = ratings[Number(startDate.slice(5, 7)) - 1];
  return rating ? { text: BOOKING_WORDS[language].seasonNotes[rating], isWarning: rating === "avoid" } : null;
};
