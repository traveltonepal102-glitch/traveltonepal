import { describe, expect, it } from "vitest";

import { nightStopsOf } from "./nightStops";

const day = (number: number, place: string, nightAltitudeM: number, title = `Day ${number}`) => ({ number, place, title, nightAltitudeM });

describe("nightStopsOf", () => {
  it("lists one stop per night", () => {
    expect(nightStopsOf([day(1, "Kathmandu", 1400), day(2, "Taplejung", 1820)])).toEqual([
      { firstDay: 1, lastDay: 1, place: "Kathmandu", altitudeM: 1400 },
      { firstDay: 2, lastDay: 2, place: "Taplejung", altitudeM: 1820 },
    ]);
  });

  it("joins nights in a row at the same place", () => {
    expect(nightStopsOf([day(6, "Ghunsa", 3595), day(7, "Ghunsa", 3595), day(8, "Khambachen", 4050)])).toEqual([
      { firstDay: 6, lastDay: 7, place: "Ghunsa", altitudeM: 3595 },
      { firstDay: 8, lastDay: 8, place: "Khambachen", altitudeM: 4050 },
    ]);
  });

  it("keeps a return to an earlier place apart", () => {
    const stops = nightStopsOf([day(6, "Ghunsa", 3595), day(7, "Lhonak", 4780), day(8, "Ghunsa", 3595)]);
    expect(stops.map((stop) => [stop.firstDay, stop.lastDay])).toEqual([[6, 6], [7, 7], [8, 8]]);
  });

  it("names a day without a place by its title and never joins it", () => {
    expect(nightStopsOf([day(1, "", 1400, "Arrive in Kathmandu"), day(2, "", 1400, "Arrive in Kathmandu")]).map((stop) => stop.place)).toEqual(["Arrive in Kathmandu", "Arrive in Kathmandu"]);
  });
});
