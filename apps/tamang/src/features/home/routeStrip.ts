import { profilePoints } from "./altitudeProfile";
import type { HomeDay } from "./types";

export type RouteStop = { name: string; altitudeM: number; isHighest: boolean };

/** A strip with fewer places than this says nothing the title doesn't. */
const MIN_STOPS = 3;

/**
 * The villages on the way (design: the village route strip under the hero), from the itinerary: each night's place and
 * a higher point passed on the day, in order (a day without a place is left out). A place met twice in a row is one
 * stop at its higher altitude (a rest day, or a pass named like the night after it); the strip ends where the trek
 * first comes back to a place it already passed, as the rest is the way home (the walk out and the drive back to
 * Kathmandu). Fewer than three places: none.
 */
export const routeStops = (days: readonly HomeDay[]): RouteStop[] => {
  const titles = new Set(days.map((day) => day.title));
  const stops: { name: string; altitudeM: number }[] = [];
  for (const point of profilePoints(days)) {
    const name = point.name.trim();
    // A day saved without its place is named by its title ("Drive to Syabrubesi"), which isn't a place.
    if (!name || titles.has(name) || point.altitudeM <= 0) continue;
    const last = stops.at(-1);
    if (last?.name === name) {
      last.altitudeM = Math.max(last.altitudeM, point.altitudeM);
      continue;
    }
    if (stops.some((stop) => stop.name === name)) break;
    stops.push({ name, altitudeM: point.altitudeM });
  }
  if (stops.length < MIN_STOPS) return [];
  const top = Math.max(...stops.map((stop) => stop.altitudeM));
  return stops.map((stop) => ({ ...stop, isHighest: stop.altitudeM === top }));
};
