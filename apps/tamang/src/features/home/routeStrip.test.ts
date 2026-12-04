import { describe, expect, it } from "vitest";

import { routeStops } from "./routeStrip";
import type { HomeDay } from "./types";

const day = (number: number, place: string, altitudeM: number, nightAltitudeM = altitudeM, topPlace = place) =>
  ({ number, title: `Day ${number}`, place, topPlace, altitudeM, nightAltitudeM }) as HomeDay;

describe("routeStops", () => {
  it("lists the villages in order up to the way home, the highest marked", () => {
    const days = [
      day(1, "Syabrubesi", 1503),
      day(2, "Gatlang", 2238),
      day(3, "Tatopani", 2607),
      day(4, "Thuman", 3165, 2338, "Nagthali"),
      day(5, "Briddim", 2229),
      day(6, "Syabrubesi", 1503),
      day(7, "Kathmandu", 1400),
    ];
    expect(routeStops(days)).toEqual([
      { name: "Syabrubesi", altitudeM: 1503, isHighest: false },
      { name: "Gatlang", altitudeM: 2238, isHighest: false },
      { name: "Tatopani", altitudeM: 2607, isHighest: false },
      { name: "Nagthali", altitudeM: 3165, isHighest: true },
      { name: "Thuman", altitudeM: 2338, isHighest: false },
      { name: "Briddim", altitudeM: 2229, isHighest: false },
    ]);
  });

  it("makes one stop of a place met twice in a row, at its higher altitude", () => {
    const days = [day(1, "Syabrubesi", 1503), day(2, "Tatopani", 2607), day(3, "Nagthali", 3165, 2338, "Nagthali"), day(4, "Briddim", 2229)];
    expect(routeStops(days).map((stop) => [stop.name, stop.altitudeM])).toEqual([
      ["Syabrubesi", 1503],
      ["Tatopani", 2607],
      ["Nagthali", 3165],
      ["Briddim", 2229],
    ]);
  });

  it("leaves out days without a place, and shows nothing for fewer than three places", () => {
    expect(routeStops([day(1, "Syabrubesi", 1503), { ...day(2, "", 2000), topPlace: "Day 2" }, day(3, "Gatlang", 2238)])).toEqual([]);
    expect(routeStops([])).toEqual([]);
  });
});
