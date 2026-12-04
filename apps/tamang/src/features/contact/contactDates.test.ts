import { describe, expect, it } from "vitest";

import { formatBookingDate } from "./contactDates";

describe("formatBookingDate", () => {
  it("writes the day in the page's language", () => {
    expect(formatBookingDate("2027-04-12", "en")).toBe("12 Apr 2027");
    expect(formatBookingDate("2027-04-12", "de")).toBe("12. Apr. 2027");
  });

  it("keeps what was typed when it isn't a day", () => {
    expect(formatBookingDate("20270-04-12", "en")).toBe("20270-04-12");
  });
});
