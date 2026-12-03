import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { altitudeProfile } from "../altitudeProfile";
import type { HomeDay } from "../types";
import { CHART_WORDS } from "../words/chartWords";
import { AltitudeCurve } from "./AltitudeCurve";
import { CARD, LABEL, SMALL } from "./contentStyles";

type AltitudeChartProps = {
  days: readonly HomeDay[];
  /** The trek's own name for its highest point (the trek editor's "High point"), for the curve's description. */
  highPointName?: string;
};

/**
 * "Altitude profile" (design: V2Home, the card under the days at a glance): the peak's altitude, then the curve night by
 * night through each day's high point. Worked out from the itinerary's days; nothing for fewer than two. In the page's
 * language (a trek page or a blog's trek block).
 */
export const AltitudeChart = async ({ days, highPointName = "" }: AltitudeChartProps) => {
  const profile = altitudeProfile(days, highPointName);
  if (!profile) return null;
  const language = await currentLanguage();
  const words = CHART_WORDS[language];

  return (
    <figure className={`${CARD} m-0 px-4.5 pt-4 pb-2.5`}>
      <figcaption className="flex items-center justify-between gap-3">
        <span className={LABEL}>{words.title}</span>
        <span className={`font-bold text-forest ${SMALL}`}>{words.max(formatAltitude(profile.peak.altitudeM, language))}</span>
      </figcaption>
      <AltitudeCurve profile={profile} dayCount={days.length} language={language} />
    </figure>
  );
};
