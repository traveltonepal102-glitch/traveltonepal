import type { HomeDay } from "./types";

/** Where the trek sleeps for one night or several in a row: "Night 6–7, Ghunsa, 3,595 m". */
export type NightStop = { firstDay: number; lastDay: number; place: string; altitudeM: number };

/**
 * The itinerary's nights as the route map lists them (design: "Where you sleep"): nights in a row at the same place and
 * altitude become one stop. A day without a place is named by its title, so it never merges with another.
 */
export const nightStopsOf = (days: readonly Pick<HomeDay, "number" | "place" | "title" | "nightAltitudeM">[]): NightStop[] =>
  days.reduce<NightStop[]>((stops, day) => {
    const place = day.place.trim();
    const last = stops.at(-1);
    if (place && last && last.place === place && last.altitudeM === day.nightAltitudeM && last.lastDay === day.number - 1) {
      return [...stops.slice(0, -1), { ...last, lastDay: day.number }];
    }
    return [...stops, { firstDay: day.number, lastDay: day.number, place: place || day.title, altitudeM: day.nightAltitudeM }];
  }, []);
