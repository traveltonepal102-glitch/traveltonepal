import type { HomeDay } from "./types";

export type ProfilePoint = { day: number; name: string; altitudeM: number; isHighest: boolean };

/**
 * The altitude profile's points from the itinerary (design: Home, itinerary chart): each night where it is slept, and
 * before it the day's high point when the day climbs higher than it sleeps (a pass, or the hike up Tserko Ri).
 */
export const profilePoints = (days: readonly HomeDay[]): ProfilePoint[] => {
  const top = Math.max(...days.map((day) => day.altitudeM));
  return days.flatMap((day) => {
    const night = { day: day.number, name: day.place || day.topPlace, altitudeM: day.nightAltitudeM, isHighest: day.nightAltitudeM === top };
    if (day.altitudeM <= day.nightAltitudeM) return [night];
    return [{ day: day.number, name: day.topPlace, altitudeM: day.altitudeM, isHighest: day.altitudeM === top }, night];
  });
};

/** The chart's floor and ceiling: round thousands of metres just below the lowest point and above the highest. */
export const profileRange = (points: readonly ProfilePoint[]) => {
  const altitudes = points.map((point) => point.altitudeM);
  return { floor: Math.max(0, Math.floor((Math.min(...altitudes) - 500) / 1000) * 1000), ceiling: Math.ceil((Math.max(...altitudes) + 300) / 1000) * 1000 };
};

/** The day the trek tops out: the one the trek editor marked as the high point, else the highest; null without days. */
export const highestDayOf = (days: readonly HomeDay[]) => days.find((day) => day.isHighPoint) ?? days.toSorted((a, b) => b.altitudeM - a.altitudeM)[0] ?? null;

/** The round thousands of metres between the chart's floor and ceiling, for its lines ("1,000", "2,000"…). */
export const profileGridLines = ({ floor, ceiling }: { floor: number; ceiling: number }) =>
  Array.from({ length: Math.max(0, (ceiling - floor) / 1000 - 1) }, (_, index) => floor + (index + 1) * 1000);
