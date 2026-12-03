import { ClampedText } from "@/components/shared/ClampedText";
import { ExpandablePhoto } from "@/components/shared/photo-viewer/ExpandablePhoto";
import { RichText } from "@/components/shared/RichText";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeDay } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

/** "Kathmandu to Thulosyabru (2,210 m)" → "Kathmandu to Thulosyabru": the altitude has its own pill. */
const routeOf = (title: string) => title.replace(/\s*\([^)]*\)\s*$/, "");

/** Where the day sleeps, or "3,870–4,984 m" on a day that climbs higher and comes back down. */
const altitudeOf = (day: HomeDay, language: SiteLanguage) =>
  day.altitudeM > day.nightAltitudeM
    ? `${formatAltitude(day.nightAltitudeM, language).replace(" m", "")}–${formatAltitude(day.altitudeM, language)}`
    : formatAltitude(day.nightAltitudeM, language);

/**
 * One day (design: Home, an itinerary card): "DAY 01", its route and what it passes, the walking time and altitude in a
 * green pill; then its photo (opens full size) beside its text, folded after five lines, and where the night is spent.
 */
export const TripDayCard = async ({ day }: { day: HomeDay }) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].day;
  const title = routeOf(day.title);
  return (
    <li className="card overflow-hidden p-0!">
      <article aria-labelledby={`day-${day.number}-h`}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-0 border-b border-solid border-line px-6 py-4.5 max-sm:px-4.5">
          <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
            <span className="flex-none rounded-[8px] bg-rust px-3 py-2 text-[13px] leading-none font-bold tracking-[0.08em] text-snow">{words.badge(String(day.number).padStart(2, "0"))}</span>
            <div className="min-w-0">
              <h3 id={`day-${day.number}-h`} className="text-[19px]! leading-[1.3]! font-bold!">
                {title}
              </h3>
              {day.subtitle && <p className="text-sm text-muted">{day.subtitle}</p>}
            </div>
          </div>
          <span className="pill bg-leaf text-leaf-ink">{[day.duration, altitudeOf(day, language)].filter(Boolean).join(" · ")}</span>
        </div>
        <div className={`grid items-start gap-5.5 px-6 py-5.5 max-sm:px-4.5 ${day.photo ? "grid-cols-[170px_minmax(0,1fr)] max-[799px]:grid-cols-1" : ""}`}>
          {day.photo && (
            <ExpandablePhoto photo={day.photo} title={words.title(day.number, title)} sizes="(min-width: 800px) 170px, 100vw" className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-sand max-[799px]:aspect-video" />
          )}
          <div className="flex min-w-0 flex-col gap-2.5">
            <ClampedText className="text-base leading-[1.65]">
              <RichText doc={day.body} className="flex flex-col gap-3" headingLevel={4} />
            </ClampedText>
            {day.place && <p className="text-[15px] text-muted">{words.night(day.place)}</p>}
          </div>
        </div>
      </article>
    </li>
  );
};
