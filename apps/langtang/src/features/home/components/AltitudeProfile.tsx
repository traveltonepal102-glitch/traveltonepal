import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { profilePoints, profileRange } from "../altitudeProfile";
import type { HomeDay } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

const WIDTH = 1200;
const BASE_Y = 240;
const TOP_Y = 50;
const LEFT = 60;
/** Each point needs about this much room for its labels: a long trek's chart scrolls sideways on a phone. */
const POINT_ROOM = 70;

/**
 * The itinerary's altitude profile (design: Home, the chart on mist): the nights and high points as orange dots on a
 * dashed sky line over a glacier area, each with its altitude, day and place. Drawn on the server from the days; screen
 * readers get the whole profile as one sentence.
 */
export const AltitudeProfile = async ({ days }: { days: readonly HomeDay[] }) => {
  const points = profilePoints(days);
  if (points.length < 2) return null;
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].profile;
  const { floor, ceiling } = profileRange(points);
  const x = (index: number) => Math.round(LEFT + (index * (WIDTH - 2 * LEFT)) / (points.length - 1));
  const y = (altitudeM: number) => Math.round(BASE_Y - ((altitudeM - floor) / (ceiling - floor)) * (BASE_Y - TOP_Y));
  const line = points.map((point, index) => `${index ? "L" : "M"}${x(index)} ${y(point.altitudeM)}`).join(" ");
  const description = words.label(points.map((point) => words.point(point.day, point.name, formatAltitude(point.altitudeM, language))).join(", "));

  return (
    <figure className="m-0 overflow-x-auto rounded-lg bg-mist px-5.5 pt-5.5 pb-2.5">
      <svg role="img" aria-label={description} viewBox={`0 0 ${WIDTH} 290`} className="block h-auto w-full" style={{ minWidth: Math.max(720, points.length * POINT_ROOM) }}>
        <line x1="0" y1={BASE_Y} x2={WIDTH} y2={BASE_Y} stroke="var(--color-glacier)" strokeWidth="1.5" />
        <path d={`${line} L${x(points.length - 1)} ${BASE_Y} L${x(0)} ${BASE_Y} Z`} fill="var(--color-glacier)" opacity="0.55" />
        <path d={line} fill="none" stroke="var(--color-sky)" strokeWidth="3" strokeDasharray="10 8" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((point, index) => (
          <g key={`${point.day}-${point.name}-${index}`} fontFamily="var(--font-body)" textAnchor="middle">
            <circle cx={x(index)} cy={y(point.altitudeM)} r={point.isHighest ? 9 : 7} fill="var(--color-panda)" stroke="var(--color-ink)" strokeWidth="2.5" />
            <text x={x(index)} y={y(point.altitudeM) - 16} fontSize="14" fontWeight="700" fill="var(--color-ink)">
              {formatAltitude(point.altitudeM, language)}
            </text>
            <text x={x(index)} y="266" fontSize="13" fontWeight="700" fill="var(--color-glacier-deep)">
              {words.day(point.day)}
            </text>
            <text x={x(index)} y="284" fontSize="13" fill="var(--color-muted)">
              {point.name}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
};
