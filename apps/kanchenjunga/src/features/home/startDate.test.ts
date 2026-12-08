import { describe, expect, it } from "vitest";

import { isInMonth, startMonths, todayInNepal } from "./startDate";

describe("today in Nepal", () => {
  it("is the day in Nepal, not the visitor's or the server's", () => {
    // 20:00 in London is already tomorrow in Kathmandu (UTC+5:45).
    expect(todayInNepal(new Date("2026-11-06T20:00:00Z"))).toBe("2026-11-07");
    expect(todayInNepal(new Date("2026-11-06T17:00:00Z"))).toBe("2026-11-06");
  });
});

describe("startMonths", () => {
  it("lists twelve months from today's, today first and the 1st of the others, over the new year", () => {
    const months = startMonths("2026-11-06");
    expect(months).toHaveLength(12);
    expect(months[0]).toEqual({ year: 2026, month: 10, date: "2026-11-06" });
    expect(months[2]).toEqual({ year: 2027, month: 0, date: "2027-01-01" });
    expect(months[11]).toEqual({ year: 2027, month: 9, date: "2027-10-01" });
  });

  it("lists nothing until the browser knows today", () => {
    expect(startMonths("")).toEqual([]);
  });

  it("finds the month a day falls in", () => {
    expect(isInMonth("2027-03-14", { year: 2027, month: 2, date: "2027-03-01" })).toBe(true);
    expect(isInMonth("2027-03-14", { year: 2026, month: 2, date: "2026-03-01" })).toBe(false);
  });
});
