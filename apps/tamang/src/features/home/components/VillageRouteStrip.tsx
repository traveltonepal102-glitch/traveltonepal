import { formatAltitude } from "@/lib/format";
import { localWords } from "@/lib/i18n/localWords";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { routeStops } from "../routeStrip";
import type { HomeDay } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/**
 * The village route strip under the hero (design: Main, "Village route strip"): the places on the way with their
 * altitudes, joined by a path line, the highest in clay; it scrolls sideways when they don't fit. Left out with fewer
 * than three places (routeStops).
 */
export const VillageRouteStrip = async ({ days }: { days: readonly HomeDay[] }) => {
  const stops = routeStops(days);
  if (stops.length === 0) return null;
  const [language, { route: words }] = await Promise.all([currentLanguage(), localWords(TREK_PAGE_WORDS)]);

  return (
    <div className="border-0 border-b border-solid border-line bg-snow">
      <div className="wrap overflow-x-auto">
        <ol aria-label={words.label} className="m-0 flex list-none items-center gap-3.5 p-0 py-5.5" style={{ minWidth: `${stops.length * 122}px` }}>
          {stops.map((stop, index) => (
            <li key={stop.name} className={`flex items-center gap-3.5 ${index < stops.length - 1 ? "flex-auto" : "flex-none"}`}>
              <span className="flex flex-none flex-col">
                <span className={`font-display text-[15px] leading-[1.2] font-semibold tracking-[0.14em] uppercase ${stop.isHighest ? "text-rust" : "text-ink"}`}>{stop.name}</span>
                <span className="text-[13px] text-muted">{formatAltitude(stop.altitudeM, language)}</span>
              </span>
              {index < stops.length - 1 && <span aria-hidden="true" className="path-line text-ink" />}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};
