import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { ExpandablePhoto } from "@/components/shared/photo-viewer/ExpandablePhoto";
import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { DayMarker } from "../itineraryDays";
import type { HomeDay } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SMALL } from "./contentStyles";

/** The timeline's mark per kind of day (design: ▶ and ■ in forest, ▲ in sun, the day's number outlined). */
const MARKS: Record<DayMarker, { tone: string; glyph?: string }> = {
  start: { tone: "border-forest bg-forest text-snow", glyph: "▶" },
  end: { tone: "border-forest bg-forest text-snow", glyph: "■" },
  high: { tone: "border-sun bg-sun text-night", glyph: "▲" },
  plain: { tone: "border-on-ink-label bg-snow text-night" },
};

/** The day's altitude, walking time and night (design: `.meta`), each only when known. */
const metaOf = (day: HomeDay, language: SiteLanguage): { icon: TrailIconName; text: string }[] =>
  [
    { icon: "mountain" as const, text: formatAltitude(day.altitudeM, language) },
    { icon: "clock" as const, text: day.duration ?? "" },
    { icon: "home" as const, text: day.place },
  ].filter((item) => item.text);

type ItineraryDayCardProps = {
  day: HomeDay;
  /** Its mark on the timeline (a blog's days: the high point, else the number). */
  marker?: DayMarker;
  /** Open when the page loads (the trek page opens the first two). */
  isOpen?: boolean;
};

/**
 * One day on the itinerary's timeline (design: V2Home day cards): its mark on the dashed line, then a native <details>
 * with "Day n: title" and its altitude, walking time and night, opening to the day's line, text and photo. Its text is
 * in the HTML while folded; its anchor (`day-3`) lets other pages link to a day.
 */
export const ItineraryDayCard = async ({ day, marker = day.isHighPoint ? "high" : "plain", isOpen = true }: ItineraryDayCardProps) => {
  const language = await currentLanguage();
  const title = SECTION_WORDS[language].day.title(day.number, day.title);
  const mark = MARKS[marker];
  return (
    <li id={`day-${day.number}`} className="group/day grid scroll-mt-18 grid-cols-[36px_minmax(0,1fr)] gap-3.5">
      <div aria-hidden="true" className="relative flex justify-center">
        <span className="absolute top-8.5 bottom-0 left-1/2 border-0 border-l-[1.5px] border-dashed border-on-ink-label group-last/day:hidden" />
        <span className={`relative flex size-8 items-center justify-center rounded-full border-[1.5px] border-solid text-xs leading-none font-bold ${mark.tone}`}>{mark.glyph ?? String(day.number).padStart(2, "0")}</span>
      </div>
      <details open={isOpen} className="group/details min-w-0">
        {/* A summary may hold a heading and phrasing only: the heading, its line and the chevron sit in its grid. */}
        <summary className="grid min-h-11 cursor-pointer list-none grid-cols-[minmax(0,1fr)_24px] items-start gap-x-3 pt-1 pb-3.5 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
          <h3 className="m-0 font-body text-[17px] leading-[1.4] font-bold tracking-normal text-night">
            {title}
          </h3>
          <TrailIcon name="chevron" size={20} className="col-start-2 row-span-2 row-start-1 mt-0.75 text-label transition-transform duration-200 group-open/details:rotate-180 motion-reduce:transition-none" />
          <span className="col-start-1 mt-1 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] leading-4.5 text-muted">
            {metaOf(day, language).map((item) => (
              <span key={item.icon} className="inline-flex items-center gap-1.25">
                <TrailIcon name={item.icon} size={13} />
                {item.text}
              </span>
            ))}
          </span>
        </summary>
        <div className="pb-5.5">
          {day.subtitle && <p className={`m-0 mb-1.5 font-semibold text-sun-ink ${SMALL}`}>{day.subtitle}</p>}
          <RichText doc={day.body} headingLevel={4} className="flex flex-col gap-3 text-text-soft" />
          {day.photo && (
            <div className="mt-3 grid grid-cols-3 gap-2 max-[640px]:grid-cols-2">
              <ExpandablePhoto photo={day.photo} title={title} sizes="(min-width: 1001px) 250px, 50vw" className="relative aspect-4/3 rounded-lg bg-line" />
            </div>
          )}
        </div>
      </details>
    </li>
  );
};
