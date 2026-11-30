import { describe, expect, it } from "vitest";

import { dayMarkerOf, routeOf } from "./itineraryDays";

describe("routeOf", () => {
  it("leaves the altitudes out of the day's title", () => {
    expect(routeOf("Pothana to Forest Camp (2,550 m)")).toBe("Pothana to Forest Camp");
    expect(routeOf("Low Camp to Siding (1,750 m), drive back to Pokhara (822 m)")).toBe("Low Camp to Siding, drive back to Pokhara");
    expect(routeOf("Dawn hike to Mardi Himal Base Camp viewpoint (about 4,500 m), down to Low Camp")).toBe("Dawn hike to Mardi Himal Base Camp viewpoint, down to Low Camp");
    expect(routeOf("Tadapani to Dobato")).toBe("Tadapani to Dobato");
  });

  it("leaves out altitudes written the German way", () => {
    expect(routeOf("Von Pothana nach Forest Camp (2.550 m)")).toBe("Von Pothana nach Forest Camp");
    expect(routeOf("Aufstieg zum Aussichtspunkt (ca. 4.500 m), Abstieg nach Low Camp")).toBe("Aufstieg zum Aussichtspunkt, Abstieg nach Low Camp");
  });

  it("keeps other words in brackets", () => {
    expect(routeOf("Khopra Danda (Ridge) to Swanta")).toBe("Khopra Danda (Ridge) to Swanta");
  });
});

describe("dayMarkerOf", () => {
  it("marks the start, the end and the high point between them", () => {
    const plain = { isHighPoint: false };
    expect(dayMarkerOf(plain, 0, 7)).toBe("start");
    expect(dayMarkerOf(plain, 6, 7)).toBe("end");
    expect(dayMarkerOf({ isHighPoint: true }, 5, 7)).toBe("high");
    expect(dayMarkerOf(plain, 3, 7)).toBe("plain");
  });
});
