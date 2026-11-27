import { MAX_REQUESTS_LENGTH, formatStartDate } from "@/features/home/bookingMessage";
import { formatDays, formatUsd } from "@/lib/format";

import { DEPOSIT_SHARE, peopleText, portersText } from "./bookingCost";
import type { BookingChoices, BookingCost, BookingDetails, DepositMethod, DetailsErrors } from "./types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** A phone number as people type it: digits, spaces, + ( ) - and dots, at least six digits. */
const PHONE = /^\+?[\d\s().-]{6,}$/;

export const DETAILS_LIMITS = { name: 80, email: 120, phone: 30, country: 60, notes: MAX_REQUESTS_LENGTH } as const;

export const EMPTY_DETAILS: BookingDetails = { name: "", email: "", phone: "", country: "", notes: "" };

/** Step 2's checks: a name and a real-looking email are needed; a WhatsApp number, if given, must look like one. */
export const checkDetails = (details: BookingDetails): DetailsErrors => {
  const errors: DetailsErrors = {};
  if (!details.name.trim()) errors.name = "Please tell us your name.";
  else if (details.name.trim().length > DETAILS_LIMITS.name) errors.name = `Please keep your name under ${DETAILS_LIMITS.name} characters.`;
  if (!EMAIL.test(details.email.trim())) errors.email = "Please check your email, e.g. name@mail.com.";
  const phone = details.phone.trim();
  if (phone && (!PHONE.test(phone) || phone.replace(/\D/g, "").length < 6)) errors.phone = "Please check the number, with its country code, e.g. +49 151 2345678.";
  if (details.country.trim().length > DETAILS_LIMITS.country) errors.country = `Please keep it under ${DETAILS_LIMITS.country} characters.`;
  if (details.notes.length > DETAILS_LIMITS.notes) errors.notes = `Please keep it under ${DETAILS_LIMITS.notes} characters.`;
  return errors;
};

export const hasErrors = (errors: DetailsErrors) => Object.keys(errors).length > 0;

const METHOD_WORDS: Record<DepositMethod, string> = { card: "card", bank: "bank transfer" };

/** The booking request as one message, for WhatsApp or the email's body: everything the steps collected. */
export const buildBookingRequest = ({ trek, startDate, people, details, method }: BookingChoices, cost: BookingCost | null) => {
  const line = (label: string, value: string) => (value.trim() ? [`${label}: ${value.trim()}`] : []);
  const share = `${Math.round(DEPOSIT_SHARE * 100)}%`;
  return [
    `Hello! I would like to book the ${trek.name} (${formatDays(trek.days)}).`,
    "",
    ...line("Start date", startDate ? formatStartDate(startDate) : ""),
    `Group: ${peopleText(people)}${cost?.porters ? ` + ${portersText(cost.porters)}` : ""}`,
    ...(cost
      ? [`Price: ${formatUsd(cost.perPerson)} per person, ${formatUsd(cost.total)} in all (${share} deposit: ${formatUsd(cost.deposit)})`, `Deposit by: ${METHOD_WORDS[method]}`]
      : []),
    "",
    ...line("Name", details.name),
    ...line("Email", details.email),
    ...line("WhatsApp", details.phone),
    ...line("Country", details.country),
    ...line("Notes", details.notes.slice(0, DETAILS_LIMITS.notes)),
  ].join("\n");
};

/** The email's subject: the trek and the day. */
export const bookingSubject = ({ trek, startDate }: Pick<BookingChoices, "trek" | "startDate">) =>
  `Booking request: ${trek.name}${startDate ? ` from ${formatStartDate(startDate)}` : ""}`;
