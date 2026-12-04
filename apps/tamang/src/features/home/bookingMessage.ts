import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { formatDays } from "@/lib/format";
import { defineWords } from "@/lib/i18n/words";
import { MAIN_LANGUAGE } from "@/lib/languages";

/** How each language writes a calendar day: "5 Oct 2026", "5. Okt. 2026". */
const DATE_LOCALES: Record<SiteLanguage, string> = { en: "en-GB", de: "de-DE" };

/** "2026-10-05" → "5 Oct 2026" ("5. Okt. 2026"): a calendar day, the same for every visitor. */
export const formatStartDate = (date: string, language: SiteLanguage = MAIN_LANGUAGE) => {
  const day = new Date(`${date}T00:00:00Z`);
  // A date field lets someone type a five-digit year, which isn't a date here: show what they typed.
  if (Number.isNaN(day.getTime())) return date;
  return new Intl.DateTimeFormat(DATE_LOCALES[language], { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(day);
};

/** The message's words: it is written in the page's language. */
const MESSAGE_WORDS = defineWords({
  en: {
    hello: (trekName: string, days: string) => `Hello! I would like to book the ${trekName} (${days}).`,
    name: "Name",
    email: "Email",
    country: "Country",
    groupSize: "Group size",
    startDate: "Start date",
    requests: "Special requests",
  },
  de: {
    hello: (trekName: string, days: string) => `Hallo! Ich möchte den ${trekName} buchen (${days}).`,
    name: "Name",
    email: "E-Mail",
    country: "Land",
    groupSize: "Gruppengröße",
    startDate: "Startdatum",
    requests: "Besondere Wünsche",
  },
});

type BookingMessage = {
  trekName: string;
  days: number;
  groupSize: string;
  startDate: string;
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  requests?: string;
  language: SiteLanguage;
};

/** The longest special-requests text we pass on (WhatsApp and mail links get unwieldy beyond this). */
export const MAX_REQUESTS_LENGTH = 1000;

/** A labelled line, left out when blank. */
const line = (label: string, value = "") => (value.trim() ? [`${label}: ${value.trim()}`] : []);

/**
 * The first message on WhatsApp or by email, in the page's language: the trek, the group, the day chosen on the page
 * and what the form adds (no price: it stays on the page).
 */
export const buildBookingMessage = ({ trekName, days, groupSize, startDate, name, email, phone, country, requests, language }: BookingMessage) => {
  const words = MESSAGE_WORDS[language];
  return [
    words.hello(trekName, formatDays(days, language)),
    "",
    ...line(words.name, name),
    ...line(words.email, email),
    ...line("WhatsApp", phone),
    ...line(words.country, country),
    `${words.groupSize}: ${groupSize}`,
    ...(startDate ? [`${words.startDate}: ${formatStartDate(startDate, language)}`] : []),
    ...line(words.requests, requests?.trim().slice(0, MAX_REQUESTS_LENGTH)),
  ].join("\n");
};
