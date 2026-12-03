import { describe, expect, it } from "vitest";

import { axisDays, CHART, chartDots, chartLabels, lineBoxes, overlaps } from "./altitudeChartLayout";
import { altitudeProfile, metresToFeet } from "./altitudeProfile";
import { dayStopsOf } from "./dayStops";
import { wrapWords } from "./wrapWords";

type Day = { number: number; place: string; highPlace?: string; altitudeM: number; nightAltitudeM: number };

const day = (number: number, place: string, nightAltitudeM: number, high?: { altitudeM: number; place?: string }): Day => ({
  number,
  place,
  highPlace: high?.place,
  altitudeM: high?.altitudeM ?? nightAltitudeM,
  nightAltitudeM,
});

/** The Mardi Himal Trek as the database has it: day 6's place is the viewpoint, its night lower down. */
const MARDI = [day(1, "Pokhara", 822), day(2, "Pothana", 1890), day(3, "Forest Camp", 2550), day(4, "Low Camp", 2970), day(5, "High Camp", 3580), day(6, "Mardi Base Camp", 2970, { altitudeM: 4500 }), day(7, "Pokhara", 822)];

const ABC = [
  day(1, "Kathmandu", 1400),
  day(2, "Pokhara", 820),
  day(3, "Ghandruk", 1940),
  day(4, "Chhomrong", 2170),
  day(5, "Bamboo", 2310),
  day(6, "Deurali", 3230),
  day(7, "Annapurna Base Camp", 4130),
  day(8, "Bamboo", 2310),
  day(9, "Jhinu Danda", 1780),
  day(10, "Pokhara", 820),
  day(11, "Kathmandu", 1400),
];

const KHOPRA = [
  day(1, "Tadapani", 2630),
  day(2, "Dobato", 3420),
  day(3, "Sistibung", 2950, { altitudeM: 3637, place: "Mulde Viewpoint" }),
  day(4, "Khopra Danda", 3660),
  day(5, "Khopra Danda", 3660, { altitudeM: 4660, place: "Khayer Lake" }),
  day(6, "Swanta", 2200, { altitudeM: 3660, place: "Khopra Danda" }),
  day(7, "Tatopani", 1200, { altitudeM: 2200, place: "Swanta" }),
  day(8, "Pokhara", 820),
];

describe("dayStopsOf", () => {
  it("gives a day without a higher point only its night", () => {
    expect(dayStopsOf(day(1, "Pokhara", 822))).toEqual({ night: { place: "Pokhara", altitudeM: 822 }, high: null });
  });

  it("names the high point and the night when both are typed", () => {
    expect(dayStopsOf(KHOPRA[2])).toEqual({ night: { place: "Sistibung", altitudeM: 2950 }, high: { place: "Mulde Viewpoint", altitudeM: 3637 } });
  });

  it("gives a day that only goes down from where it starts no high point", () => {
    expect(dayStopsOf(KHOPRA[5], 3660)).toEqual({ night: { place: "Swanta", altitudeM: 2200 }, high: null });
  });

  it("reads the place as the high point when the day sleeps lower and names no high point", () => {
    expect(dayStopsOf(MARDI[5])).toEqual({ night: { place: "", altitudeM: 2970 }, high: { place: "Mardi Base Camp", altitudeM: 4500 } });
  });
});

describe("altitudeProfile", () => {
  it("needs two days", () => {
    expect(altitudeProfile([MARDI[0]])).toBeNull();
  });

  it("puts a day's high point between its nights and names it after the trek's high point", () => {
    const profile = altitudeProfile(MARDI, "Mardi Himal Base Camp");
    expect(profile?.points.map((point) => [point.kind, point.slot])).toContainEqual(["high", 4.5]);
    expect(profile?.peak).toMatchObject({ place: "Mardi Himal Base Camp", altitudeM: 4500, day: 6 });
    expect(profile?.highestNight).toMatchObject({ place: "High Camp", altitudeM: 3580 });
    expect(profile?.first).toMatchObject({ place: "Pokhara", altitudeM: 822 });
    expect(profile?.sleepsBelowPeak).toBe(true);
  });

  it("knows when the highest point is a night", () => {
    const profile = altitudeProfile(ABC, "Annapurna Base Camp");
    expect(profile?.peak).toMatchObject({ kind: "night", place: "Annapurna Base Camp", day: 7 });
    expect(profile?.sleepsBelowPeak).toBe(false);
  });

  it("turns metres into feet", () => {
    expect(metresToFeet(822)).toBe(2697);
    expect(metresToFeet(4500)).toBe(14764);
  });
});

describe("the altitude chart's layout", () => {
  it.each([
    ["Mardi Himal", MARDI, 7],
    ["Annapurna Base Camp", ABC, 11],
    ["Khopra Ridge", KHOPRA, 8],
  ])("names the peak and never lets a label overlap another or the line (%s)", (_, days, count) => {
    const profile = altitudeProfile(days);
    if (!profile) throw new Error("No profile");
    const dots = chartDots(profile, count);
    const labels = chartLabels(dots, profile, "en");
    expect(labels.filter((label) => label.isPeak)).toHaveLength(1);
    expect(dots[0]?.x).toBe(CHART.left);
    expect(dots.at(-1)?.x).toBe(CHART.right);
    expect(Math.min(...dots.map((dot) => dot.y))).toBe(CHART.top);
    expect(Math.max(...dots.map((dot) => dot.y))).toBe(CHART.low);
    const boxes = labels.map((label) => label.box);
    lineBoxes(dots).forEach((piece) => boxes.forEach((box) => expect(overlaps(box, piece)).toBe(false)));
    boxes.forEach((box, index) => {
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(CHART.width);
      boxes.slice(index + 1).forEach((other) => expect(overlaps(box, other)).toBe(false));
    });
  });

  it("names a day hike over its dot and leaves out the start of a day going down", () => {
    const profile = altitudeProfile(KHOPRA);
    if (!profile) throw new Error("No profile");
    expect(profile.points.filter((point) => point.kind === "high").map((point) => point.place)).toEqual(["Mulde Viewpoint", "Khayer Lake"]);
    const peak = chartLabels(chartDots(profile, KHOPRA.length), profile, "en").find((label) => label.isPeak);
    expect(peak).toMatchObject({ lines: ["Khayer Lake", "4,660 m"], hasName: true });
  });

  it("writes the altitudes the German way on a German page", () => {
    const profile = altitudeProfile(KHOPRA);
    if (!profile) throw new Error("No profile");
    const peak = chartLabels(chartDots(profile, KHOPRA.length), profile, "de").find((label) => label.isPeak);
    expect(peak).toMatchObject({ lines: ["Khayer Lake", "4.660 m"], hasName: true });
  });

  it("puts each night's place under its day, wrapped to the room between days", () => {
    const profile = altitudeProfile(ABC);
    if (!profile) throw new Error("No profile");
    const days = axisDays(profile, ABC.length);
    expect(days).toHaveLength(11);
    expect(days[6]).toMatchObject({ day: 7, placeLines: ["Annapurna", "Base Camp"] });
    days.forEach(({ x }) => expect(x).toBeGreaterThanOrEqual(0));
  });

  it("labels a rest day's night only once", () => {
    const profile = altitudeProfile(KHOPRA);
    if (!profile) throw new Error("No profile");
    const keys = chartLabels(chartDots(profile, KHOPRA.length), profile, "en").map((label) => label.key);
    expect(keys).toContain("night-4");
    expect(keys).not.toContain("night-5");
  });
});

describe("wrapWords", () => {
  it("fills lines word by word", () => {
    expect(wrapWords("Mardi Himal Base Camp viewpoint", 18)).toEqual(["Mardi Himal Base", "Camp viewpoint"]);
    expect(wrapWords("Mardi Himal Base Camp", 18)).toEqual(["Mardi Himal", "Base Camp"]);
    expect(wrapWords("Pokhara", 10)).toEqual(["Pokhara"]);
    expect(wrapWords("", 10)).toEqual([]);
  });

  it("ends what doesn't fit in the last line with an ellipsis", () => {
    expect(wrapWords("One two three four five", 8)).toEqual(["One two", "three f…"]);
    expect(wrapWords("Extraordinarily", 8)).toEqual(["Extraor…"]);
  });
});
