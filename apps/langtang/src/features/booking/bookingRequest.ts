import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { MAX_REQUESTS_LENGTH } from "@/features/home/bookingMessage";
import { formatDays, formatUsd } from "@/lib/format";

import { DEPOSIT_SHARE, peopleText, portersText } from "./bookingCost";
import { formatBookingDate } from "./bookingDates";
import { BOOKING_WORDS } from "./bookingWords";
import type { BookingChoices, BookingCost, BookingDetails, DetailsErrors } from "./types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** A phone number as people type it: digits, spaces, + ( ) - and dots, at least six digits. */
const PHONE = /^\+?[\d\s().-]{6,}$/;

export const DETAILS_LIMITS = { name: 80, email: 120, phone: 30, country: 60, notes: MAX_REQUESTS_LENGTH } as const;

export const EMPTY_DETAILS: BookingDetails = { name: "", email: "", phone: "", country: "", notes: "" };

/** Step 2's checks: a name and a real-looking email are needed; a WhatsApp number, if given, must look like one. */
export const checkDetails = (details: BookingDetails, language: SiteLanguage): DetailsErrors => {
  const words = BOOKING_WORDS[language].errors;
  const errors: DetailsErrors = {};
  if (!details.name.trim()) errors.name = words.name;
  else if (details.name.trim().length > DETAILS_LIMITS.name) errors.name = words.nameTooLong(DETAILS_LIMITS.name);
  if (!EMAIL.test(details.email.trim())) errors.email = words.email;
  const phone = details.phone.trim();
  if (phone && (!PHONE.test(phone) || phone.replace(/\D/g, "").length < 6)) errors.phone = words.phone;
  if (details.country.trim().length > DETAILS_LIMITS.country) errors.country = words.tooLong(DETAILS_LIMITS.country);
  if (details.notes.length > DETAILS_LIMITS.notes) errors.notes = words.tooLong(DETAILS_LIMITS.notes);
  return errors;
};

export const hasErrors = (errors: DetailsErrors) => Object.keys(errors).length > 0;

/** The deposit's share as the language writes it: "20%", "20 %". */
export const depositShareText = (language: SiteLanguage) => BOOKING_WORDS[language].percent(Math.round(DEPOSIT_SHARE * 100));

/** The booking request as one message in the page's language, for WhatsApp or the email's body: everything the steps collected. */
export const buildBookingRequest = ({ trek, startDate, people, details, method }: BookingChoices, cost: BookingCost | null, language: SiteLanguage) => {
  const words = BOOKING_WORDS[language].message;
  const money = (amount: number) => formatUsd(amount, language, trek.currency);
  const line = (label: string, value: string) => (value.trim() ? [`${label}: ${value.trim()}`] : []);
  return [
    words.hello(trek.name, formatDays(trek.days, language)),
    "",
    ...line(words.startDate, startDate ? formatBookingDate(startDate, language) : ""),
    `${words.group}: ${peopleText(people, language)}${cost?.porters ? ` + ${portersText(cost.porters, language)}` : ""}`,
    ...(cost ? [words.price(money(cost.perPerson), money(cost.total), depositShareText(language), money(cost.deposit)), words.depositBy[method]] : []),
    "",
    ...line(words.name, details.name),
    ...line(words.email, details.email),
    ...line(words.whatsApp, details.phone),
    ...line(words.country, details.country),
    ...line(words.notes, details.notes.slice(0, DETAILS_LIMITS.notes)),
  ].join("\n");
};

/** The email's subject: the trek and the day. */
export const bookingSubject = ({ trek, startDate }: Pick<BookingChoices, "trek" | "startDate">, language: SiteLanguage) =>
  BOOKING_WORDS[language].message.subject(trek.name, startDate ? formatBookingDate(startDate, language) : "");
