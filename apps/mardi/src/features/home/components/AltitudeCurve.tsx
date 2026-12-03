import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { formatAltitude } from "@/lib/format";

import { axisDays, CHART, chartDots, chartLabels, LINE_HEIGHT } from "../altitudeChartLayout";
import type { AltitudeProfile } from "../altitudeProfile";
import { CHART_WORDS } from "../words/chartWords";

/** The fill's gradient: the same on every chart, so a page with two (a blog) may define it twice. */
const GRADIENT_ID = "altitude-fill";

/** "Altitude each night: Pokhara 822 m, …, day hike to Mardi Himal Base Camp at 4,500 m, …": the curve in words. */
const describe = (profile: AltitudeProfile, language: SiteLanguage) => {
  const words = CHART_WORDS[language];
  return words.described(
    profile.points
      .map((point) => {
        const altitude = formatAltitude(point.altitudeM, language);
        return point.kind === "high" ? words.dayHike(point.place, altitude) : words.night(point.place, point.day, altitude);
      })
      .join(", "),
  );
};

type AltitudeCurveProps = { profile: AltitudeProfile; dayCount: number; language: SiteLanguage };

/**
 * The altitude profile's curve (design: V2Home): a forest line over a fading green fill, a white dot per night and day
 * hike with its altitude (a day hike's name over it), the peak in sun, and along the bottom each day with the place it
 * sleeps. Scrolls sideways on a narrow phone, where its labels would be too small to read. In the page's `language`.
 */
export const AltitudeCurve = ({ profile, dayCount, language }: AltitudeCurveProps) => {
  const words = CHART_WORDS[language];
  const dots = chartDots(profile, dayCount);
  const labels = chartLabels(dots, profile, language);
  const line = dots.map((dot, index) => `${index ? "L" : "M"}${dot.x.toFixed(1)} ${dot.y.toFixed(1)}`).join(" ");
  const first = dots[0];
  const last = dots.at(-1);
  const isPeak = (key: string) => key === `${profile.peak.kind}-${profile.peak.day}`;

  return (
    <div role="group" aria-label={words.scrolls} tabIndex={0} className="mt-1.5 overflow-x-auto">
      <svg role="img" aria-label={describe(profile, language)} viewBox={`0 0 ${CHART.width} ${CHART.height}`} className="block h-auto w-full min-w-140">
        <defs>
          <linearGradient id={GRADIENT_ID} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopOpacity=".28" style={{ stopColor: "var(--color-forest)" }} />
            <stop offset="1" stopOpacity="0" style={{ stopColor: "var(--color-forest)" }} />
          </linearGradient>
        </defs>
        {first && last && <path d={`${line} L${last.x} ${CHART.base} L${first.x} ${CHART.base} Z`} fill={`url(#${GRADIENT_ID})`} />}
        <path d={line} fill="none" className="stroke-forest" strokeWidth="2.5" strokeLinejoin="round" />
        {dots.map((dot) => {
          const key = `${dot.kind}-${dot.day}`;
          return isPeak(key) ? (
            <circle key={key} cx={dot.x} cy={dot.y} r="6" className="fill-sun stroke-snow" strokeWidth="2" />
          ) : (
            <circle key={key} cx={dot.x} cy={dot.y} r="4.5" className="fill-snow stroke-forest" strokeWidth="2" />
          );
        })}
        <g className="font-body text-[11px] font-semibold" textAnchor="middle">
          {labels.map((label) => (
            <text key={label.key} x={label.x} y={label.y - (label.lines.length - 1) * LINE_HEIGHT} className={label.isPeak ? "fill-sun-ink" : "fill-text"}>
              {label.lines.map((line, index) => (
                <tspan key={index} x={label.x} dy={index ? LINE_HEIGHT : 0} className={label.hasName && index < label.lines.length - 1 ? "fill-night font-bold" : undefined}>
                  {line}
                </tspan>
              ))}
            </text>
          ))}
        </g>
        <g className="font-body text-[11px]" textAnchor="middle">
          {axisDays(profile, dayCount).map(({ day, x, placeLines }) => (
            <text key={day} x={x} y={CHART.axisY} className="fill-label">
              {words.axisDay(day)}
              {placeLines.map((line, index) => (
                <tspan key={index} x={x} y={CHART.placeY + index * LINE_HEIGHT} className="fill-text font-semibold">
                  {line}
                </tspan>
              ))}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
};
