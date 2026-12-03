import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { formatAltitude } from "@/lib/format";

import type { AltitudeProfile, ProfilePoint } from "./altitudeProfile";
import { wrapWords } from "./wrapWords";

/**
 * The altitude profile's drawing area in SVG units (design: V2Home, "Altitude profile"): the days from `left` to
 * `right`, the lowest point at `low` and the peak at `top`, the fill down to `base`, the day numbers on `axisY` and each
 * night's place in up to two lines from `placeY`.
 */
export const CHART = { width: 760, height: 244, left: 40, right: 720, top: 62, low: 172, base: 186, axisY: 204, placeY: 218 } as const;

/** One line of the chart's 11px text. */
export const LINE_HEIGHT = 12;

export type ChartDot = ProfilePoint & { x: number; y: number };

export type Box = { left: number; right: number; top: number; bottom: number };

/** A dot's label: the high point's name (when it has one) over its altitude, its last line's baseline at `y`. */
export type ChartLabel = { key: string; lines: string[]; hasName: boolean; x: number; y: number; isPeak: boolean; box: Box };

/** A day along the bottom: its number and where it sleeps. */
export type AxisDay = { day: number; x: number; placeLines: string[] };

/** Mukta semibold at 11px: about 6 units a character, so a label's box can be checked before it is drawn. */
const CHAR_WIDTH = 6;
/** The lowest a label may reach: clear of the day numbers along the bottom. */
const LABEL_FLOOR = CHART.axisY - 9;
/** A high point's name wraps after this many characters (about 110 units). */
const NAME_CHARS = 18;

const keyOf = (point: ProfilePoint) => `${point.kind}-${point.day}`;

const stepOf = (dayCount: number) => (dayCount > 1 ? (CHART.right - CHART.left) / (dayCount - 1) : 0);

/** Each point where it is drawn: the days spread evenly across the width, the lowest point at the bottom line and the peak at the top. */
export const chartDots = (profile: AltitudeProfile, dayCount: number): ChartDot[] => {
  const step = stepOf(dayCount);
  const lowest = Math.min(...profile.points.map((point) => point.altitudeM));
  const range = profile.peak.altitudeM - lowest;
  const yOf = (metres: number) => (range > 0 ? CHART.low - ((metres - lowest) / range) * (CHART.low - CHART.top) : (CHART.low + CHART.top) / 2);
  return profile.points.map((point) => ({ ...point, x: CHART.left + point.slot * step, y: yOf(point.altitudeM) }));
};

/** Along the bottom, each day's number with the place it sleeps, wrapped to the room between two days. */
export const axisDays = (profile: AltitudeProfile, dayCount: number): AxisDay[] => {
  const step = stepOf(dayCount);
  const maxChars = Math.max(4, Math.floor((step - 6) / CHAR_WIDTH));
  const placeOf = new Map(profile.points.filter((point) => point.kind === "night").map((point) => [point.slot, point.place]));
  return Array.from({ length: dayCount }, (_, index) => {
    const placeLines = wrapWords(placeOf.get(index) ?? "", maxChars);
    const half = (Math.max(2, ...placeLines.map((line) => line.length)) * CHAR_WIDTH) / 2;
    const x = Math.min(CHART.width - half, Math.max(half, CHART.left + index * step));
    return { day: index + 1, x, placeLines };
  });
};

export const overlaps = (a: Box, b: Box) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

/** The curve as small boxes every few units, so no label is drawn over the line. */
export const lineBoxes = (dots: readonly ChartDot[]): Box[] =>
  dots.slice(1).flatMap((dot, index) => {
    const from = dots[index];
    const steps = Math.max(1, Math.ceil(Math.hypot(dot.x - from.x, dot.y - from.y) / 4));
    return Array.from({ length: steps }, (_, step) => {
      const x = from.x + ((dot.x - from.x) * step) / steps;
      const y = from.y + ((dot.y - from.y) * step) / steps;
      return { left: x - 2, right: x + 2, top: y - 2, bottom: y + 2 };
    });
  });

/** A label's box, its last line's baseline at y, centred on x but kept inside the chart's sides. */
export const labelBox = (lines: readonly string[], x: number, baseline: number) => {
  const width = Math.max(...lines.map((line) => line.length)) * CHAR_WIDTH + 4;
  const centre = Math.min(CHART.width - width / 2, Math.max(width / 2, x));
  const top = baseline - 10 - (lines.length - 1) * LINE_HEIGHT;
  return { x: centre, box: { left: centre - width / 2, right: centre + width / 2, top, bottom: baseline + 2 } };
};

/** Over the dot (centred, then starting or ending at it), else under it. */
const placementsOf = (dot: ChartDot, lines: readonly string[], isPeak: boolean) => {
  const above = dot.y - (isPeak ? 14 : 12);
  const below = dot.y + 20 + (lines.length - 1) * LINE_HEIGHT;
  const half = (Math.max(...lines.map((line) => line.length)) * CHAR_WIDTH) / 2;
  return [above, below]
    .flatMap((baseline) => [labelBox(lines, dot.x, baseline), labelBox(lines, dot.x + half, baseline), labelBox(lines, dot.x - half, baseline)])
    .map((placement) => ({ ...placement, baseline: placement.box.bottom - 2 }));
};

/**
 * Each point's altitude by its dot (the peak's always), a day's high point (a viewpoint, a lake) with its name over it,
 * as the nights' places are along the bottom. A label goes over the dot, else under it, with just the altitude when the
 * name has no room, and is left out when nothing fits: no label overlaps another, a dot or the line. A night at the same
 * place and height as the night before (a rest day) keeps one. Altitudes as the page's `language` writes them.
 */
export const chartLabels = (dots: readonly ChartDot[], profile: AltitudeProfile, language: SiteLanguage): ChartLabel[] => {
  const isPeak = (dot: ChartDot) => keyOf(dot) === keyOf(profile.peak);
  const nights = dots.filter((dot) => dot.kind === "night");
  const repeatsNightBefore = (dot: ChartDot) => {
    const before = nights[nights.indexOf(dot) - 1];
    return dot.kind === "night" && before !== undefined && before.place === dot.place && before.altitudeM === dot.altitudeM;
  };
  const candidates = dots
    .filter((dot) => !repeatsNightBefore(dot))
    .toSorted((a, b) => Number(isPeak(b)) - Number(isPeak(a)) || Number(b.kind === "high") - Number(a.kind === "high"));
  const taken: Box[] = [...dots.map((dot) => ({ left: dot.x - 6, right: dot.x + 6, top: dot.y - 6, bottom: dot.y + 6 })), ...lineBoxes(dots)];
  const fitsChart = (box: Box) => box.top >= 0 && box.bottom <= LABEL_FLOOR && !taken.some((other) => overlaps(box, other));

  return candidates.flatMap((dot): ChartLabel[] => {
    const altitude = formatAltitude(dot.altitudeM, language);
    const peak = isPeak(dot);
    const named = dot.kind === "high" && dot.place ? [...wrapWords(dot.place, NAME_CHARS), altitude] : null;
    const options = [...(named ? [{ lines: named, hasName: true }] : []), { lines: [altitude], hasName: false }];
    const tries = options.flatMap((option) => placementsOf(dot, option.lines, peak).map((placement) => ({ ...option, ...placement })));
    const chosen = tries.find(({ box }) => fitsChart(box)) ?? (peak ? tries[0] : undefined);
    if (!chosen) return [];
    taken.push(chosen.box);
    return [{ key: keyOf(dot), lines: chosen.lines, hasName: chosen.hasName, x: chosen.x, y: chosen.baseline, isPeak: peak, box: chosen.box }];
  });
};
