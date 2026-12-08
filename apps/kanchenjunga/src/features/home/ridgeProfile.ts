import type { HomeDay } from "./types";

/** The drawing's box: points between TOP (the highest day) and BASE (sea level), across WIDTH. */
export type RidgeBox = { width: number; top: number; base: number };

export type RidgePoint = { x: number; y: number; day: HomeDay };

/** A marked place: the highest day (`isTop`), else one of the next highest peaks of the route. */
export type RidgeLabel = RidgePoint & { isTop: boolean; anchor: "start" | "middle" | "end" };

const round = (value: number) => Math.round(value * 10) / 10;

/** Each day's highest point along the route, from sea level at `base` up to the trek's highest at `top`. */
export const ridgePoints = (days: readonly HomeDay[], box: RidgeBox): RidgePoint[] => {
  const highest = Math.max(...days.map((day) => day.altitudeM), 1);
  const step = days.length > 1 ? box.width / (days.length - 1) : 0;
  return days.map((day, index) => ({ x: round(index * step), y: round(box.base - (day.altitudeM / highest) * (box.base - box.top)), day }));
};

/** A day higher than both neighbours (or the route's ends): a summit, pass or base camp worth naming. */
const isPeak = (points: readonly RidgePoint[], index: number) => {
  const altitude = points[index]?.day.altitudeM ?? 0;
  return (points[index - 1]?.day.altitudeM ?? 0) <= altitude && (points[index + 1]?.day.altitudeM ?? 0) <= altitude;
};

/**
 * The places to name on the ridge: the highest day, then up to `count - 1` other peaks from the highest down, none closer
 * than `gap` days to one already named, so their words never overlap. Their words sit at the start or end near an edge.
 */
export const ridgeLabels = (points: readonly RidgePoint[], width: number, count = 4, gap = 2): RidgeLabel[] => {
  const byHeight = points.map((point, index) => ({ point, index })).filter(({ index }) => isPeak(points, index));
  byHeight.sort((a, b) => b.point.day.altitudeM - a.point.day.altitudeM);
  const chosen: { point: RidgePoint; index: number }[] = [];
  for (const candidate of byHeight) {
    if (chosen.length === count) break;
    if (chosen.every(({ index }) => Math.abs(index - candidate.index) > gap)) chosen.push(candidate);
  }
  const edge = width * 0.08;
  return chosen
    .toSorted((a, b) => a.index - b.index)
    .map(({ point }) => ({ ...point, isTop: point === chosen[0]?.point, anchor: point.x < edge ? "start" : point.x > width - edge ? "end" : "middle" }));
};

/** The ridge's line, and the same closed down to the base for its tinted ground. */
export const ridgePaths = (points: readonly RidgePoint[], box: RidgeBox) => {
  const line = points.map(({ x, y }) => `${x},${y}`).join(" ");
  return { line, area: `M0,${box.base} L${line.replaceAll(" ", " L")} L${box.width},${box.base} Z` };
};

/** A short name for a day's highest point: its place when the trek editor left the high point's name blank (the title is long). */
export const ridgePlace = (day: HomeDay) => (day.topPlace === day.title && day.place ? day.place : day.topPlace);

/** The highest night of the route (where you sleep, not where you walk to), for the band's figures. */
export const highestNight = (days: readonly HomeDay[]) =>
  days.reduce<HomeDay | undefined>((best, day) => (!best || day.nightAltitudeM > best.nightAltitudeM ? day : best), undefined);
