import { describe, expect, it } from "vitest";

import { highestDayOf, profileGridLines, profilePoints, profileRange } from "./altitudeProfile";
import type { HomeDay } from "./types";

const day = (number: number, place: string, nightAltitudeM: number, top?: { place: string; altitudeM: number }): HomeDay => ({
  number,
  title: `Day ${number}`,
  subtitle: "",
  altitudeM: top?.altitudeM ?? nightAltitudeM,
  topPlace: top?.place ?? place,
  place,
  nightAltitudeM,
  isHighPoint: Boolean(top),
  body: { type: "doc", content: [] },
});

const days = [day(1, "Thulosyabru", 2210), day(2, "Lama Hotel", 2470), day(3, "Kyanjin Gompa", 3830, { place: "Tserko Ri", altitudeM: 4984 }), day(4, "Kathmandu", 1400)];

describe("the altitude profile", () => {
  it("has a point per night, and the high point before the night of a day that climbs higher", () => {
    expect(profilePoints(days).map((point) => `${point.day} ${point.name} ${point.altitudeM}`)).toEqual([
      "1 Thulosyabru 2210",
      "2 Lama Hotel 2470",
      "3 Tserko Ri 4984",
      "3 Kyanjin Gompa 3830",
      "4 Kathmandu 1400",
    ]);
    expect(profilePoints(days).filter((point) => point.isHighest).map((point) => point.name)).toEqual(["Tserko Ri"]);
  });

  it("runs from a round thousand below the lowest point to one above the highest", () => {
    expect(profileRange(profilePoints(days))).toEqual({ floor: 0, ceiling: 6000 });
    expect(profileRange([{ day: 1, name: "A", altitudeM: 2700, isHighest: true }])).toEqual({ floor: 2000, ceiling: 3000 });
  });

  it("draws a line at each round thousand between the floor and the ceiling", () => {
    expect(profileGridLines({ floor: 0, ceiling: 4000 })).toEqual([1000, 2000, 3000]);
    expect(profileGridLines({ floor: 2000, ceiling: 3000 })).toEqual([]);
  });
});

describe("highestDayOf", () => {
  it("takes the day marked as the high point, else the highest", () => {
    expect(highestDayOf(days)?.number).toBe(3);
    expect(highestDayOf([day(1, "Syabrubesi", 1460), day(2, "Gatlang", 2238), day(3, "Kathmandu", 1400)])?.number).toBe(2);
    expect(highestDayOf([])).toBeNull();
  });
});
