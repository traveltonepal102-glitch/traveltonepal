/** Today in Nepal, as a date field's value ("2026-11-06"). */
export const todayInNepal = (now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(now);

const DAY_MS = 86_400_000;

/** A calendar day ("2026-12-12") as UTC midnight, so adding days never meets a clock change. */
const toTime = (date: string) => Date.parse(`${date}T00:00:00Z`);
const toDate = (time: number) => new Date(time).toISOString().slice(0, 10);

/** "2026-12-12" + 7 → "2026-12-19" */
export const addDays = (date: string, days: number) => toDate(toTime(date) + days * DAY_MS);

/** The last day a trek can start: a year from today, less a day (the start-date pickers offer the next 12 months). */
export const lastStartDate = (today: string) => addDays(toDate(Date.UTC(Number(today.slice(0, 4)) + 1, Number(today.slice(5, 7)) - 1, Number(today.slice(8, 10)))), -1);

/** A start date the picker accepts: a real day from today to a year ahead; anything else is null. */
export const isStartDateAllowed = (date: string, today: string) => /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(toTime(date)) && date >= today && date <= lastStartDate(today);

export type StartMonth = { year: number; /** 0 = January */ month: number };

/** The 12 months a trek can start in, this one first. */
export const startMonths = (today: string): StartMonth[] => {
  const year = Number(today.slice(0, 4));
  const month = Number(today.slice(5, 7)) - 1;
  return Array.from({ length: 12 }, (_, index) => ({ year: year + Math.floor((month + index) / 12), month: (month + index) % 12 }));
};

/** "2027-04-12" is in April 2027. */
export const isInMonth = (date: string, { year, month }: StartMonth) => Number(date.slice(0, 4)) === year && Number(date.slice(5, 7)) - 1 === month;

/**
 * The start date when a month is chosen: the same day of the month as the one chosen before (28th at most, so every
 * month has it), never before today.
 */
export const dateInMonth = ({ year, month }: StartMonth, dayOfMonth: number, today: string) => {
  const date = toDate(Date.UTC(year, month, Math.min(Math.max(dayOfMonth, 1), 28)));
  return date < today ? today : date;
};
