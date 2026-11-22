type DayAltitudes = { place: string; highPlace?: string; altitudeM: number; nightAltitudeM: number };

export type DayStop = { place: string; altitudeM: number };

/** Where a day sleeps, and its higher point when it climbs above that (a pass, a viewpoint before going down). */
export type DayStops = { night: DayStop; high: DayStop | null };

/**
 * A day's night and high point. A day that climbs higher than it sleeps but has no name for that point often has the
 * point's name in its place ("Poon Hill" for a night in Tadapani): then the place names the high point and the night
 * is given by its altitude only, so the page never puts the night somewhere it isn't. A day whose highest point is no
 * higher than the night before (`startAltitudeM`) only goes down from where it starts: it has no high point of its own.
 */
export const dayStopsOf = ({ place, highPlace, altitudeM, nightAltitudeM }: DayAltitudes, startAltitudeM = 0): DayStops => {
  const night = { place: place.trim(), altitudeM: nightAltitudeM };
  if (altitudeM <= nightAltitudeM || altitudeM <= startAltitudeM) return { night, high: null };
  const named = highPlace?.trim();
  if (named) return { night, high: { place: named, altitudeM } };
  return { night: { place: "", altitudeM: nightAltitudeM }, high: { place: night.place, altitudeM } };
};
