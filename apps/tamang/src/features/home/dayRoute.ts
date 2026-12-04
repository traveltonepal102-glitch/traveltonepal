/** Where a day starts and ends, for "Syabrubesi ——— Gatlang"; `via`: the words of a pass on the way ("over Nagthali"). */
export type DayRoute = { from: string; to: string; via: string };

/** An altitude in brackets anywhere in the title ("(3,165 m)"): the day shows its altitude on its own line. */
const ALTITUDE = /\s*\([^)]*\d[^)]*\)/g;
/**
 * How the day travels, before the first place ("Drive Kathmandu to Syabrubesi", "Fahrt von Kathmandu nach Syabrubesi"):
 * the duration says so already. English and German, as the trek editor writes titles in the page's language.
 */
const LEADING_VERB = /^(?:drive|fly|flight|trek|walk|hike|jeep|bus|transfer|fahrt|flug|wanderung|jeepfahrt|busfahrt)\s+(?:from\s+|von\s+)?/i;
/** Between the two places: "to" ("nach", "bis"), an arrow or a dash with spaces around it. */
const SEPARATOR = /\s+(?:to|nach|bis|→|–|—|-)\s+/i;
/** A pass or viewpoint between them: "Tatopani over Nagthali", "Briddim via Khanjim", "Tatopani über Nagthali". */
const VIA = /\s+((?:over|via|über)\s+.+)$/i;

/**
 * A day's start and end from its title as the trek editor writes it ("Syabrubesi to Gatlang (2,238 m)", "Tatopani over
 * Nagthali (3,165 m) to Thuman"). A title that names one place or a rest day ("Rest day in Gatlang") is all `from`,
 * with no `to`; the days' own altitudes and durations are shown apart, never read from the title.
 */
export const dayRouteOf = (title: string): DayRoute => {
  const plain = title.replace(ALTITUDE, "").replace(/\s+/g, " ").trim();
  const parts = plain.replace(LEADING_VERB, "").split(SEPARATOR);
  if (parts.length !== 2 || !parts[0] || !parts[1]) return { from: plain, to: "", via: "" };
  const [start, end] = parts;
  const via = VIA.exec(start);
  return { from: via ? start.slice(0, via.index).trim() : start.trim(), to: end.trim(), via: via?.[1]?.trim() ?? "" };
};
