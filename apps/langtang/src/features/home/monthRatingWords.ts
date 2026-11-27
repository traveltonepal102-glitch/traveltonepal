import type { MonthRating } from "@ttn/ui/lib/bestMonths";

/** What a month's rating means for a start date (design: "Best month", "Possible", "Not ideal"). */
export const MONTH_RATING_WORDS: Record<MonthRating, string> = { best: "Best month", possible: "Possible", avoid: "Not ideal" };

/** The rating's words for the month of a date ("2027-04-12" → April's), or "" without ratings or a date. */
export const monthWordFor = (date: string, ratings: readonly MonthRating[] | undefined) => {
  const rating = date && ratings?.[Number(date.slice(5, 7)) - 1];
  return rating ? MONTH_RATING_WORDS[rating] : "";
};
