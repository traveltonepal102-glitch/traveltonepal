import type { HomeDay } from "./types";

/** A day's mark on the itinerary's timeline (design: ▶ the first day, ■ the last, ▲ the high point, "02" the others). */
export type DayMarker = "start" | "end" | "high" | "plain";

/**
 * "Pothana to Forest Camp (2,550 m)" → "Pothana to Forest Camp" (also "(about 2,550 m)", "(ca. 2.550 m)", "(etwa 2.550 m)"):
 * the day's title without its altitudes, for the table's route.
 */
export const routeOf = (title: string) =>
  title
    .replace(/\s*\((?:about\s+|ca\.\s*|etwa\s+)?[\d.,]+\s*m\)/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();

/** The first and last days mark the start and end of the trek; between them, the day that reaches the high point. */
export const dayMarkerOf = (day: Pick<HomeDay, "isHighPoint">, index: number, count: number): DayMarker => {
  if (index === 0) return "start";
  if (index === count - 1) return "end";
  return day.isHighPoint ? "high" : "plain";
};
