import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { formatStartDate } from "@/features/home/bookingMessage";
import { addDays, isStartDateAllowed, lastStartDate } from "@/features/home/startDate";

/** The days a start date may be: the trek page's picker's rules (today in Nepal to a year ahead). */
export const startDateLimits = (today: string) => ({ min: today, max: lastStartDate(today) });

export const isStartDateValid = isStartDateAllowed;

/** "12 Apr 2027 – 19 Apr 2027": the first and last day of a trek this many days long. */
export const tripDates = (startDate: string, days: number) => `${formatStartDate(startDate)} – ${formatStartDate(addDays(startDate, Math.max(0, days - 1)))}`;

export type SeasonNote = { text: string; isWarning: boolean };

const NOTES: Record<MonthRating, SeasonNote> = {
  best: { text: "One of the best months for this trek", isWarning: false },
  possible: { text: "A possible month: ask us about the weather on the trail", isWarning: false },
  avoid: { text: "Not ideal: monsoon rain or deep winter on the trail. Ask us before you choose it", isWarning: true },
};

/** What the region's month ratings say about the start date's month; null without ratings or a valid date. */
export const seasonNote = (ratings: readonly MonthRating[], startDate: string): SeasonNote | null => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || ratings.length !== 12) return null;
  const rating = ratings[Number(startDate.slice(5, 7)) - 1];
  return rating ? NOTES[rating] : null;
};
