import { formatAltitude } from "@/lib/format";

import { altitudeProfile } from "../altitudeProfile";
import type { HomeDay } from "../types";
import { AltitudeCurve } from "./AltitudeCurve";
import { CARD, LABEL, SMALL } from "./contentStyles";

type AltitudeChartProps = {
  days: readonly HomeDay[];
  /** The trek's own name for its highest point (the trek editor's "High point"), for the curve's description. */
  highPointName?: string;
};

/**
 * "Altitude profile" (design: V2Home, the card under the days at a glance): the peak's altitude, then the curve night by
 * night through each day's high point. Worked out from the itinerary's days; nothing for fewer than two.
 */
export const AltitudeChart = ({ days, highPointName = "" }: AltitudeChartProps) => {
  const profile = altitudeProfile(days, highPointName);
  if (!profile) return null;

  return (
    <figure className={`${CARD} m-0 px-4.5 pt-4 pb-2.5`}>
      <figcaption className="flex items-center justify-between gap-3">
        <span className={LABEL}>Altitude profile</span>
        <span className={`font-bold text-forest ${SMALL}`}>Max {formatAltitude(profile.peak.altitudeM)}</span>
      </figcaption>
      <AltitudeCurve profile={profile} dayCount={days.length} />
    </figure>
  );
};
