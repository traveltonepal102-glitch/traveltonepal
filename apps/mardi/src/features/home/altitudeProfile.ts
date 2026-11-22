import { dayStopsOf } from "./dayStops";
import type { HomeDay } from "./types";

type ProfileDay = Pick<HomeDay, "number" | "place" | "highPlace" | "altitudeM" | "nightAltitudeM">;

/**
 * A point on the altitude curve: each night at its day's place along the axis (`slot` = the day's index), and a day's
 * higher point (a day hike, a pass) halfway between the night before and that day's night.
 */
export type ProfilePoint = { kind: "night" | "high"; day: number; place: string; altitudeM: number; slot: number };

export type AltitudeProfile = {
  points: ProfilePoint[];
  first: ProfilePoint;
  highestNight: ProfilePoint;
  /** The highest point of the trek, a night or a day's high point. */
  peak: ProfilePoint;
  /** True when the trek's highest point is only visited by day: you sleep lower. */
  sleepsBelowPeak: boolean;
};

const highestOf = (points: readonly ProfilePoint[]) => points.reduce((top, point) => (point.altitudeM > top.altitudeM ? point : top));

/**
 * The trek's altitude by night and its high points, from the itinerary's days; null for fewer than two days. The
 * trek's own name for its highest point (`highPointName`) labels the peak when it is a day's high point.
 */
export const altitudeProfile = (days: readonly ProfileDay[], highPointName = ""): AltitudeProfile | null => {
  if (days.length < 2) return null;
  const stops = days.flatMap((day, index): ProfilePoint[] => {
    const { night, high } = dayStopsOf(day, days[index - 1]?.nightAltitudeM);
    const nightPoint: ProfilePoint = { kind: "night", day: day.number, ...night, slot: index };
    return high ? [{ kind: "high", day: day.number, ...high, slot: Math.max(0, index - 0.5) }, nightPoint] : [nightPoint];
  });
  const rawPeak = highestOf(stops);
  const name = highPointName.trim();
  const peak = rawPeak.kind === "high" && name ? { ...rawPeak, place: name } : rawPeak;
  const points = stops.map((point) => (point === rawPeak ? peak : point));
  const nights = points.filter((point) => point.kind === "night");
  const highestNight = highestOf(nights);
  return { points, first: nights[0] ?? peak, highestNight, peak, sleepsBelowPeak: peak.altitudeM > highestNight.altitudeM };
};

/** 822 → 2,697: metres in feet, rounded. */
export const metresToFeet = (metres: number) => Math.round(metres * 3.28084);
