import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { highestDayOf, profileGridLines, profilePoints, profileRange } from "../altitudeProfile";
import type { HomeDay } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

const WIDTH = 740;
/** The thousand-metre lines start here, their numbers before it; the points start further in, clear of the numbers. */
const AXIS = 40;
const LEFT = 84;
const RIGHT = 700;
const TOP_Y = 46;
const BASE_Y = 230;
/** Each point needs about this much room for its name: a long trek's chart scrolls sideways on a phone. */
const POINT_ROOM = 62;

/**
 * "Where you sleep each night" (design: Main, the card under the itinerary): each night, and a day's high point when it
 * climbs higher than it sleeps, as dots on an ink line over a sand area, thousand-metre lines behind; the highest in
 * clay with its altitude. Drawn on the server from the days; screen readers get the whole profile as one sentence.
 */
export const AltitudeProfile = async ({ days }: { days: readonly HomeDay[] }) => {
  const points = profilePoints(days);
  const highestDay = highestDayOf(days);
  if (points.length < 2 || !highestDay) return null;
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].profile;
  const range = profileRange(points);
  const x = (index: number) => Math.round(LEFT + (index * (RIGHT - LEFT)) / (points.length - 1));
  const y = (altitudeM: number) => Math.round(BASE_Y - ((altitudeM - range.floor) / (range.ceiling - range.floor)) * (BASE_Y - TOP_Y));
  const line = points.map((point, index) => `${index ? "L" : "M"}${x(index)} ${y(point.altitudeM)}`).join(" ");
  const description = words.label(points.map((point) => words.point(point.day, point.name, formatAltitude(point.altitudeM, language))).join(", "));

  return (
    <figure className="card m-0 mt-2 flex flex-col gap-2.5">
      <figcaption className="flex flex-col gap-1">
        <strong className="font-display text-[19px] leading-[1.3] font-semibold">{words.title}</strong>
        <span className="text-sm text-muted">{words.caption(highestDay.topPlace, formatAltitude(highestDay.altitudeM, language), highestDay.number)}</span>
      </figcaption>
      <div className="overflow-x-auto">
        <svg role="img" aria-label={description} viewBox={`0 0 ${WIDTH} 270`} className="block h-auto w-full font-body" style={{ minWidth: Math.max(620, points.length * POINT_ROOM) }}>
          {profileGridLines(range).map((altitude) => (
            <g key={altitude}>
              <line x1={AXIS} y1={y(altitude)} x2={RIGHT} y2={y(altitude)} stroke="var(--color-line)" />
              <text x={AXIS - 6} y={y(altitude) + 4} textAnchor="end" fontSize="11" fill="var(--color-muted)">
                {formatAltitude(altitude, language).replace(" m", "")}
              </text>
            </g>
          ))}
          <path d={`${line} L${RIGHT} ${BASE_Y} L${LEFT} ${BASE_Y} Z`} fill="var(--color-sand)" />
          <path d={line} fill="none" stroke="var(--color-ink)" strokeWidth="1.5" />
          {points.map((point, index) => {
            const isFirstOfDay = points[index - 1]?.day !== point.day;
            const tone = point.isHighest ? "var(--color-rust)" : "var(--color-ink)";
            return (
              <g key={`${point.day}-${point.name}-${index}`} textAnchor="middle">
                <circle cx={x(index)} cy={y(point.altitudeM)} r={point.isHighest ? 6 : 4} fill={tone} />
                <text x={x(index)} y={y(point.altitudeM) - (point.isHighest ? 14 : 12)} fontSize="11" fontWeight="600" fill={tone}>
                  {point.isHighest ? `${point.name} ${formatAltitude(point.altitudeM, language).replace(" m", "")}` : point.name}
                </text>
                {isFirstOfDay && (
                  <text x={x(index)} y="252" fontSize="11" fill="var(--color-muted)">
                    {words.day(point.day)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
};
