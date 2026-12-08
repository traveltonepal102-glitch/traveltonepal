import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { highestNight, ridgeLabels, ridgePaths, ridgePlace, ridgePoints } from "../ridgeProfile";
import type { RidgeBox } from "../ridgeProfile";
import type { HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/** Wide screens get four named places; a phone's narrower drawing (larger words) only the highest. */
const WIDE: RidgeBox & { height: number; labels: number; font: number } = { width: 1280, height: 220, top: 44, base: 192, labels: 4, font: 15 };
const NARROW: typeof WIDE = { width: 640, height: 260, top: 56, base: 222, labels: 1, font: 24 };

type RidgeDrawingProps = { trek: HomeTrek; box: typeof WIDE; language: SiteLanguage; className: string };

/** The ridge itself: the line and its tinted ground, a dot per day, the named places and the days along the base. */
const RidgeDrawing = ({ trek, box, language, className }: RidgeDrawingProps) => {
  const words = TREK_PAGE_WORDS[language].ridge;
  const points = ridgePoints(trek.itinerary.days, box);
  const labels = ridgeLabels(points, box.width, box.labels);
  const { line, area } = ridgePaths(points, box);
  const top = labels.find((label) => label.isTop);
  const axis = [points[0], top, points.at(-1)].flatMap((point, index) => (point ? [{ point, anchor: (["start", "middle", "end"] as const)[index] }] : []));
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${box.width} ${box.height}`} className={`block h-auto w-full overflow-visible ${className}`} fontSize={box.font}>
      <path d={area} className="fill-rhodo/7" />
      <polyline points={line} fill="none" strokeWidth={box.font / 5} strokeLinejoin="round" className="stroke-rhodo" />
      <line x1={0} y1={box.base} x2={box.width} y2={box.base} className="stroke-field" />
      {points.map(({ x, y, day }) => (
        <circle key={day.number} cx={x} cy={y} r={box.font / 5} className="fill-charcoal" />
      ))}
      {labels.map(({ x, y, day, isTop, anchor }) => (
        <g key={day.number} textAnchor={anchor}>
          <circle cx={x} cy={y} r={isTop ? box.font / 2 : box.font / 2.5} className={isTop ? "fill-rhodo" : "fill-charcoal"} />
          <text x={x} y={y - box.font * 1.5} className={`font-bold ${isTop ? "fill-rhodo" : "fill-charcoal"}`}>
            {ridgePlace(day)}
          </text>
          <text x={x} y={y - box.font * 2.6} fontSize={box.font * 0.87} className="fill-muted">
            {formatAltitude(day.altitudeM, language)}
          </text>
        </g>
      ))}
      {axis.map(({ point, anchor }) => (
        <text key={anchor} x={point.x} y={box.base + box.font * 1.6} textAnchor={anchor} fontSize={box.font * 0.87} className="fill-muted">
          {words.day(point.day.number)}
        </text>
      ))}
    </svg>
  );
};

const Figure = ({ icon, value, text }: { icon: TrailIconName; value: string; text: string }) => (
  <p className="flex items-center gap-3">
    <span className="inline-flex size-12 flex-none items-center justify-center rounded-brand bg-white text-rhodo">
      <TrailIcon name={icon} size={24} />
    </span>
    <span className="flex flex-col">
      <strong className="text-[22px] leading-7 text-charcoal">{value}</strong>
      <span className="text-sm leading-5 text-muted">{text}</span>
    </span>
  </p>
);

/**
 * The route's altitude ridge (design: Home, under the hero), drawn from the itinerary: each day's highest point, the
 * highest day and the next peaks named, with the distance, the highest night and the days beside the heading. The words
 * read the ridge as one sentence; the drawing itself is hidden from screen readers.
 */
export const RouteRidge = async ({ trek }: { trek: HomeTrek }) => {
  const { days } = trek.itinerary;
  if (days.length < 3) return null;
  const language = await currentLanguage();
  const words = TREK_PAGE_WORDS[language].ridge;
  const top = days.reduce((best, day) => (day.altitudeM > best.altitudeM ? day : best));
  const night = highestNight(days);
  const at = (day: (typeof days)[number]) => `${ridgePlace(day)} ${formatAltitude(day.altitudeM, language)}`;
  const [first, last] = [days[0], days.at(-1)];
  return (
    <section aria-labelledby="ridge-h" className="bg-snow pt-12 pb-10 max-md:pt-9 max-md:pb-8">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionHeading id="ridge-h" eyebrow={words.eyebrow} title={words.title(days.length, ridgePlace(top))} />
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {trek.distanceKm && <Figure icon="route" value={`${trek.distanceKm} km`} text={words.distance} />}
            {night && <Figure icon="bed" value={formatAltitude(night.nightAltitudeM, language)} text={words.highestNight(night.place)} />}
            <Figure icon="calendar" value={words.days(trek.days)} text={words.daysText} />
          </div>
        </div>
        <figure className="m-0 mt-5">
          <figcaption className="sr-only">{first && last && words.summary(at(first), at(top), at(last))}</figcaption>
          <RidgeDrawing trek={trek} box={WIDE} language={language} className="max-md:hidden" />
          <RidgeDrawing trek={trek} box={NARROW} language={language} className="md:hidden" />
        </figure>
      </div>
    </section>
  );
};
