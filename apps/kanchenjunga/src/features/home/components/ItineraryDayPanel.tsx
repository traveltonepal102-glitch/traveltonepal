import { ExpandablePhoto } from "@/components/shared/photo-viewer/ExpandablePhoto";
import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeDay } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

const CHIP = "inline-flex items-center gap-1.5 rounded-full bg-snow px-3 py-1 text-sm leading-5 font-semibold text-charcoal";

/**
 * One day of the itinerary opened (design: the day's white card under its row): its text, where it tops out and where it
 * sleeps, the high point marked, and its photo beside the text when the trek editor gave it one.
 */
export const ItineraryDayPanel = async ({ day }: { day: HomeDay }) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].day;
  return (
    <div className="flex flex-wrap items-start gap-6 rounded-lg bg-snow p-4.5 max-sm:p-4">
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
        <RichText doc={day.body} className="flex flex-col gap-3 text-base leading-6.5 text-text [--text-measure:none]" headingLevel={4} />
        <p className="m-0 flex flex-wrap gap-2">
          {day.isHighPoint && (
            <span className="inline-flex items-center gap-1.5 rounded-xs bg-rhodo px-3 py-1.5 text-[13px] leading-4 font-semibold tracking-[0.12em] text-white uppercase">
              <TrailIcon name="mountain" size={15} />
              {words.highPoint}
            </span>
          )}
          {day.duration && (
            <span className={`${CHIP} md:hidden`}>
              <TrailIcon name="clock" size={14} />
              {day.duration}
            </span>
          )}
          <span className={CHIP}>
            <TrailIcon name="mountain" size={14} className="text-rhodo" />
            {words.highest(formatAltitude(day.altitudeM, language))}
            {day.topPlace && day.altitudeM !== day.nightAltitudeM ? ` · ${day.topPlace}` : ""}
          </span>
          <span className={CHIP}>
            <TrailIcon name="bed" size={14} className="text-rhodo" />
            {words.night(formatAltitude(day.nightAltitudeM, language))}
          </span>
        </p>
      </div>
      {day.photo && (
        <div className="relative aspect-[4/3] w-full flex-[0_1_300px] overflow-hidden rounded-brand bg-snow">
          <ExpandablePhoto photo={day.photo} title={words.title(day.number, day.title)} sizes="(min-width: 768px) 300px, 100vw" className="absolute inset-0 size-full" />
        </div>
      )}
    </div>
  );
};
