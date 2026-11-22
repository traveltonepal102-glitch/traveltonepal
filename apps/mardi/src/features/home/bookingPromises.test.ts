import { describe, expect, it } from "vitest";

import { bookingPromisesOf } from "./bookingPromises";

describe("bookingPromisesOf", () => {
  it("names the licensed guide and porters only when the trek includes them", () => {
    expect(bookingPromisesOf([{ title: "Licensed guide and porters", text: "first-aid trained, insured and fairly paid." }])).toEqual([
      "Private trek on your own dates",
      "Licensed guide and porters",
    ]);
    expect(bookingPromisesOf([{ title: "Guide:", text: "An experienced, licensed trekking guide." }])).toEqual(["Private trek on your own dates", "Licensed guide"]);
  });

  it("claims only the private trek otherwise", () => {
    expect(bookingPromisesOf([{ title: "Permits", text: "ACAP" }])).toEqual(["Private trek on your own dates"]);
    expect(bookingPromisesOf([])).toEqual(["Private trek on your own dates"]);
  });
});
