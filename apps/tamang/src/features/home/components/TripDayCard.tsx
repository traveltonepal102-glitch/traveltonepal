import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Image from "next/image";

import { ExpandablePhoto } from "@/components/shared/photo-viewer/ExpandablePhoto";
import { RichText } from "@/components/shared/RichText";
import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { dayRouteOf } from "../dayRoute";
import type { HomeDay } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

/** Where the day sleeps, or "2,338–3,165 m" on a day that climbs higher and comes back down. */
const altitudeOf = (day: HomeDay, language: SiteLanguage) =>
  day.altitudeM > day.nightAltitudeM
    ? `${formatAltitude(day.nightAltitudeM, language).replace(" m", "")}–${formatAltitude(day.altitudeM, language)}`
    : formatAltitude(day.nightAltitudeM, language);

type TripDayCardProps = {
  day: HomeDay;
  /** The day the trek tops out: its dot is clay. */
  isHighest: boolean;
  /** The first day is open when the page loads (design). */
  isOpen: boolean;
};

/**
 * One day on the itinerary's line (design: Main, itinerary): its number in a dot on the stone line, then a row that
 * opens it, "Syabrubesi ——— Gatlang" with "Day 02 · 5–6 hrs · 2,238 m" under it. Open, it shows the day's text (all
 * of it in the page), its photo when it has one and where the night is spent, by the stone-roof mark.
 */
export const TripDayCard = async ({ day, isHighest, isOpen }: TripDayCardProps) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].day;
  const route = dayRouteOf(day.title);
  const meta = [words.label(day.number), route.via, day.duration, altitudeOf(day, language), isHighest ? words.highPoint : "", day.subtitle].filter(Boolean).join(" · ");

  return (
    <li className="relative pl-16 max-sm:pl-14">
      <span aria-hidden="true" className="absolute inset-y-0 left-5.25 w-px bg-stone max-sm:left-4.5" />
      <span
        aria-hidden="true"
        className={`absolute top-4.5 left-0 flex size-10.75 items-center justify-center rounded-full border border-solid font-display text-[15px] leading-none font-semibold max-sm:size-9.5 max-sm:text-sm ${isHighest ? "border-rust bg-rust text-snow" : "border-ink bg-paper text-ink"}`}
      >
        {words.number(day.number)}
      </span>
      <details open={isOpen} className="group border-0 border-b border-solid border-line py-3.5">
        <summary className="flex cursor-pointer list-none flex-col gap-1 py-1.5 [&::-webkit-details-marker]:hidden">
          <span className="flex w-full items-center gap-3.5">
            <h3 className="flex min-w-0 flex-1 items-center gap-3.5 text-[21px]! leading-[1.25]! max-sm:gap-2.5 max-sm:text-lg!">
              <span>{route.from}</span>
              {route.to && (
                <>
                  <span aria-hidden="true" className="path-line" />
                  <span className="sr-only">{words.to}</span>
                  <span>{route.to}</span>
                </>
              )}
            </h3>
            <span aria-hidden="true" className="w-5.5 flex-none text-center font-display text-[26px] leading-none font-light text-rust">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">–</span>
            </span>
          </span>
          <span className="text-sm text-muted">{meta}</span>
        </summary>
        <div className={`grid items-start gap-5 pt-1.5 pr-10 pb-2 max-sm:pr-0 ${day.photo ? "grid-cols-[160px_minmax(0,1fr)] max-[599px]:grid-cols-1" : ""}`}>
          {day.photo && (
            <ExpandablePhoto photo={day.photo} title={words.title(day.number, day.title)} sizes="(min-width: 600px) 160px, 100vw" className="relative aspect-4/3 w-full overflow-hidden rounded-sm bg-sand max-[599px]:aspect-video" />
          )}
          <div className="flex min-w-0 flex-col gap-2.5">
            <RichText doc={day.body} className="flex flex-col gap-3 text-base leading-[1.6]" headingLevel={4} />
            {day.place && (
              <p className="inline-flex items-center gap-2 text-sm text-muted">
                <Image src="/brand/roof-mark.png" alt="" width={400} height={131} sizes="28px" className="h-auto w-7 flex-none" />
                {words.night(day.place)}
              </p>
            )}
          </div>
        </div>
      </details>
    </li>
  );
};
