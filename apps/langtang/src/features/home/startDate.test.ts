import { describe, expect, it } from "vitest";

import { addDays, dateInMonth, isInMonth, isStartDateAllowed, lastStartDate, startMonths, todayInNepal } from "./startDate";

describe("today in Nepal", () => {
  it("is the day in Nepal, not the visitor's or the server's", () => {
    // 20:00 in London is already tomorrow in Kathmandu (UTC+5:45).
    expect(todayInNepal(new Date("2026-11-06T20:00:00Z"))).toBe("2026-11-07");
    expect(todayInNepal(new Date("2026-11-06T17:00:00Z"))).toBe("2026-11-06");
  });
});

describe("start dates", () => {
  it("adds days across months and years", () => {
    expect(addDays("2026-12-28", 7)).toBe("2027-01-04");
    expect(addDays("2027-03-01", -1)).toBe("2027-02-28");
  });

  it("offers the next 12 months, this one first", () => {
    const months = startMonths("2026-11-27");
    expect(months).toHaveLength(12);
    expect(months[0]).toEqual({ year: 2026, month: 10 });
    expect(months[2]).toEqual({ year: 2027, month: 0 });
    expect(months[11]).toEqual({ year: 2027, month: 9 });
    expect(lastStartDate("2026-11-27")).toBe("2027-11-26");
  });

  it("accepts only real days from today to a year ahead", () => {
    expect(isStartDateAllowed("2026-12-12", "2026-11-27")).toBe(true);
    expect(isStartDateAllowed("2026-11-26", "2026-11-27")).toBe(false);
    expect(isStartDateAllowed("2027-11-27", "2026-11-27")).toBe(false);
    expect(isStartDateAllowed("20270-01-01", "2026-11-27")).toBe(false);
  });

  it("keeps the day of the month when a month is chosen, never before today", () => {
    expect(dateInMonth({ year: 2027, month: 3 }, 12, "2026-11-27")).toBe("2027-04-12");
    expect(dateInMonth({ year: 2027, month: 1 }, 31, "2026-11-27")).toBe("2027-02-28");
    expect(dateInMonth({ year: 2026, month: 10 }, 3, "2026-11-27")).toBe("2026-11-27");
    expect(isInMonth("2027-04-12", { year: 2027, month: 3 })).toBe(true);
  });
});
