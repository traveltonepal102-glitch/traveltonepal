import { describe, expect, it } from "vitest";

import { bookingHref } from "./bookingLink";

describe("the booking link", () => {
  it("carries the trek, the group and the day chosen", () => {
    expect(bookingHref({ trekSlug: "langtang-valley-trek", groupIndex: 1, startDate: "2027-04-12" })).toBe("/book?trek=langtang-valley-trek&group=1&date=2027-04-12");
  });

  it("leaves the day out before the browser has read today", () => {
    expect(bookingHref({ trekSlug: "tamang-heritage-trek", groupIndex: 0, startDate: "" })).toBe("/book?trek=tamang-heritage-trek&group=0");
  });
});
