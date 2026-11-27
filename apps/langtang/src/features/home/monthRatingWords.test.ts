import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { describe, expect, it } from "vitest";

import { monthWordFor } from "./monthRatingWords";

const RATINGS: MonthRating[] = ["possible", "possible", "best", "best", "best", "avoid", "avoid", "avoid", "possible", "best", "best", "best"];

describe("a start date's month rating", () => {
  it("names the month's rating", () => {
    expect(monthWordFor("2027-04-12", RATINGS)).toBe("Best month");
    expect(monthWordFor("2027-07-01", RATINGS)).toBe("Not ideal");
    expect(monthWordFor("2027-01-20", RATINGS)).toBe("Possible");
  });

  it("says nothing without ratings or a date", () => {
    expect(monthWordFor("2027-04-12", undefined)).toBe("");
    expect(monthWordFor("", RATINGS)).toBe("");
  });
});
