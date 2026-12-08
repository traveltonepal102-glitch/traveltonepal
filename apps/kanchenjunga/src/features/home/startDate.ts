/** Today in Nepal, as a date field's value ("2026-11-06"). */
export const todayInNepal = (now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(now);

/** A month the trek may start in: `date` is the day the chip picks (today in this month, else the 1st). */
export type StartMonth = { year: number; month: number; date: string };

/** The next `count` months from today's (today as "2026-11-06"), for the start-month chips; none until today is known. */
export const startMonths = (today: string, count = 12): StartMonth[] => {
  const [year, month] = today.split("-").map(Number);
  if (!year || !month) return [];
  return Array.from({ length: count }, (_, step) => {
    const index = month - 1 + step;
    const next = { year: year + Math.floor(index / 12), month: index % 12 };
    return { ...next, date: step === 0 ? today : `${next.year}-${String(next.month + 1).padStart(2, "0")}-01` };
  });
};

/** Whether a start day ("2027-03-14") falls in a month of startMonths. */
export const isInMonth = (date: string, { year, month }: StartMonth) => date.startsWith(`${year}-${String(month + 1).padStart(2, "0")}-`);
