import { describe, expect, it } from "vitest";

import { highestNight, ridgeLabels, ridgePaths, ridgePlace, ridgePoints } from "./ridgeProfile";
import type { HomeDay } from "./types";

const day = (number: number, altitudeM: number, nightAltitudeM = altitudeM): HomeDay =>
  ({ number, altitudeM, nightAltitudeM, topPlace: `Place ${number}`, place: `Night ${number}`, title: "", subtitle: "", isHighPoint: false, body: { type: "doc", content: [] } }) as HomeDay;

const BOX = { width: 1000, top: 50, base: 250 };
const DAYS = [day(1, 1400), day(2, 2000), day(3, 4000), day(4, 3000), day(5, 5000, 4500), day(6, 4200), day(7, 4600), day(8, 1000)];

describe("ridgePoints", () => {
  it("spreads the days across the width, the highest at the top and sea level at the base", () => {
    const points = ridgePoints(DAYS, BOX);
    expect(points[0]).toMatchObject({ x: 0, y: 194 });
    expect(points[4]).toMatchObject({ y: 50 });
    expect(points.at(-1)?.x).toBe(1000);
  });

  it("draws one day in the middle of nowhere without dividing by zero", () => {
    expect(ridgePoints([day(1, 3000)], BOX)[0]).toMatchObject({ x: 0, y: 50 });
  });
});

describe("ridgeLabels", () => {
  it("names the highest day and the other peaks more days apart than the gap, in route order", () => {
    const labels = ridgeLabels(ridgePoints(DAYS, BOX), BOX.width, 4, 1);
    expect(labels.map((label) => [label.day.number, label.isTop])).toEqual([
      [3, false],
      [5, true],
      [7, false],
    ]);
  });

  it("keeps the words of a label near an edge inside the drawing", () => {
    const labels = ridgeLabels(ridgePoints([day(1, 5000), day(2, 1000), day(3, 1000), day(4, 4000)], BOX), BOX.width);
    expect(labels.map((label) => label.anchor)).toEqual(["start", "end"]);
  });
});

describe("ridgePaths", () => {
  it("closes the ground under the line down to the base", () => {
    const { line, area } = ridgePaths(ridgePoints([day(1, 1000), day(2, 2000)], BOX), BOX);
    expect(line).toBe("0,150 1000,50");
    expect(area).toBe("M0,250 L0,150 L1000,50 L1000,250 Z");
  });
});

describe("highestNight", () => {
  it("is the night slept highest, not the highest day", () => {
    expect(highestNight(DAYS)?.number).toBe(7);
    expect(highestNight([])).toBeUndefined();
  });
});

describe("ridgePlace", () => {
  it("names the day's high point, its place when only the long title stands for it", () => {
    expect(ridgePlace({ ...day(1, 5143), topPlace: "Pangpema", title: "Day hike to Pangpema" })).toBe("Pangpema");
    expect(ridgePlace({ ...day(1, 5143), topPlace: "Day hike to Pangpema", title: "Day hike to Pangpema", place: "Pangpema" })).toBe("Pangpema");
    expect(ridgePlace({ ...day(1, 5143), topPlace: "Arrive", title: "Arrive", place: "" })).toBe("Arrive");
  });
});
