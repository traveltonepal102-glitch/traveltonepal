import { describe, expect, it } from "vitest";

import { bookingPromisesOf } from "./bookingPromises";
import { BOOKING_WORDS } from "./words/bookingWords";

describe("bookingPromisesOf", () => {
  it("names the licensed guide and porters only when the trek includes them", () => {
    expect(bookingPromisesOf([{ title: "Licensed guide and porters", text: "first-aid trained, insured and fairly paid." }])).toEqual(["private", "guidePorters"]);
    expect(bookingPromisesOf([{ title: "Guide:", text: "An experienced, licensed trekking guide." }])).toEqual(["private", "guide"]);
  });

  it("claims only the private trek otherwise", () => {
    expect(bookingPromisesOf([{ title: "Permits", text: "ACAP" }])).toEqual(["private"]);
    expect(bookingPromisesOf([])).toEqual(["private"]);
  });

  it("reads a trek's inclusions typed in German", () => {
    expect(bookingPromisesOf([{ title: "Staatlich lizenzierter Guide", text: "und Gepäckträger, versichert." }])).toEqual(["private", "guidePorters"]);
    expect(bookingPromisesOf([{ title: "Guide", text: "Ein erfahrener, lizenzierter Trekking-Guide." }])).toEqual(["private", "guide"]);
  });

  it("words each promise in the page's language", () => {
    expect(bookingPromisesOf([{ title: "Licensed guide and porters", text: "" }]).map((promise) => BOOKING_WORDS.en.card.promises[promise])).toEqual([
      "Private trek on your own dates",
      "Licensed guide and porters",
    ]);
    expect(BOOKING_WORDS.de.card.promises.private).toBe("Privater Trek zu Ihren Wunschterminen");
  });
});
