import { describe, expect, it } from "vitest";

import { bookingHref } from "./bookingLink";

describe("the booking link", () => {
  it("carries the trek, the group and the day chosen", () => {
    expect(bookingHref({ trekSlug: "langtang-valley-trek", groupIndex: 1, startDate: "2027-04-12", language: "en" })).toBe("/book/?trek=langtang-valley-trek&group=1&date=2027-04-12");
  });

  it("leaves the day out before the browser has read today", () => {
    expect(bookingHref({ trekSlug: "tamang-heritage-trek", groupIndex: 0, startDate: "", language: "en" })).toBe("/book/?trek=tamang-heritage-trek&group=0");
  });

  it("goes to the German booking page from a German page", () => {
    expect(bookingHref({ trekSlug: "langtang-valley-trek", groupIndex: 1, startDate: "", language: "de" })).toBe("/de/buchen/?trek=langtang-valley-trek&group=1");
  });
});
