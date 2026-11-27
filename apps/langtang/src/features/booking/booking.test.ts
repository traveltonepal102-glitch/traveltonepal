import { describe, expect, it } from "vitest";

import { bookingCost, maxPeopleOf, nextPriceHint, porterOf } from "./bookingCost";
import { isStartDateValid, seasonNote, tripDates } from "./bookingDates";
import { EMPTY_DETAILS, bookingSubject, buildBookingRequest, checkDetails } from "./bookingRequest";
import type { BookingTrek } from "./types";

const TREK: BookingTrek = {
  slug: "langtang-valley-trek",
  name: "Langtang Valley Trek",
  days: 8,
  href: "/",
  prices: [
    { label: "1 person", priceUsd: 570, range: { min: 1, max: 1 } },
    { label: "2 people", priceUsd: 375, range: { min: 2, max: 2 } },
    { label: "3–5 people", priceUsd: 340, range: { min: 3, max: 5 } },
    { label: "6–9 people", priceUsd: 290, range: { min: 6, max: 9 } },
    { label: "9–12 people", priceUsd: 270, range: { min: 9, max: 12 } },
  ],
  ratings: ["possible", "possible", "best", "best", "best", "avoid", "avoid", "avoid", "possible", "best", "best", "best"],
  porter: { priceUsd: 170, text: "USD 170 per porter for the trek." },
  included: ["Jeep transfers"],
};

describe("bookingCost", () => {
  it("prices the group, the porters (one for two) and the 20% deposit", () => {
    expect(bookingCost(TREK, 3, true)).toEqual({ perPerson: 340, groupLabel: "3–5 people", porters: 2, porterTotal: 340, total: 1360, deposit: 272, balance: 1088 });
  });

  it("leaves porters out unless asked for, and the biggest group the price allows wins an overlap", () => {
    expect(bookingCost(TREK, 9, false)).toMatchObject({ perPerson: 270, porters: 0, total: 2430 });
  });

  it("has no cost without prices", () => {
    expect(bookingCost({ ...TREK, prices: [] }, 2, true)).toBeNull();
    expect(maxPeopleOf({ ...TREK, prices: [] })).toBe(12);
  });

  it("hints the next cheaper group size only at the top of a group", () => {
    expect(nextPriceHint(TREK, 2)).toBe("At 3 people, each pays $340.");
    expect(nextPriceHint(TREK, 4)).toBeNull();
    expect(nextPriceHint(TREK, 12)).toBeNull();
  });
});

describe("porterOf", () => {
  it("reads the porter's price from the not-included lines", () => {
    expect(porterOf([{ title: "Meals", text: "About USD 15 a day" }, { title: "Porter", text: "Optional, USD 260 per porter for the 12 days." }])).toEqual({ priceUsd: 260, text: "Optional, USD 260 per porter for the 12 days." });
  });

  it("is null when no line names a porter with a price", () => {
    expect(porterOf([{ title: "Porter", text: "Ask us" }])).toBeNull();
  });
});

describe("dates", () => {
  it("allows today to a year ahead, real days only", () => {
    expect(isStartDateValid("2026-11-27", "2026-11-27")).toBe(true);
    expect(isStartDateValid("2027-11-26", "2026-11-27")).toBe(true);
    expect(isStartDateValid("2027-11-27", "2026-11-27")).toBe(false);
    expect(isStartDateValid("2026-11-26", "2026-11-27")).toBe(false);
    expect(isStartDateValid("", "2026-11-27")).toBe(false);
  });

  it("names the first and last day", () => {
    expect(tripDates("2027-04-12", 8)).toBe("12 Apr 2027 – 19 Apr 2027");
  });

  it("warns about a month to avoid", () => {
    expect(seasonNote(TREK.ratings, "2027-07-01")?.isWarning).toBe(true);
    expect(seasonNote(TREK.ratings, "2027-10-10")?.isWarning).toBe(false);
    expect(seasonNote([], "2027-10-10")).toBeNull();
  });
});

describe("checkDetails", () => {
  it("needs a name and a real email", () => {
    expect(checkDetails(EMPTY_DETAILS)).toEqual({ name: "Please tell us your name.", email: "Please check your email, e.g. name@mail.com." });
  });

  it("checks a WhatsApp number only when one is given", () => {
    const valid = { ...EMPTY_DETAILS, name: "Anna", email: "anna@mail.com" };
    expect(checkDetails(valid)).toEqual({});
    expect(checkDetails({ ...valid, phone: "+49 151 2345678" })).toEqual({});
    expect(checkDetails({ ...valid, phone: "call me" }).phone).toBeDefined();
  });
});

describe("buildBookingRequest", () => {
  it("writes everything the steps collected, and leaves out what is blank", () => {
    const choices = { trek: TREK, startDate: "2027-04-12", people: 2, hasPorter: true, method: "bank" as const, details: { ...EMPTY_DETAILS, name: " Anna ", email: "anna@mail.com" } };
    expect(buildBookingRequest(choices, bookingCost(TREK, 2, true))).toBe(
      [
        "Hello! I would like to book the Langtang Valley Trek (8 days).",
        "",
        "Start date: 12 Apr 2027",
        "Group: 2 people + 1 porter",
        "Price: $375 per person, $920 in all (20% deposit: $184)",
        "Deposit by: bank transfer",
        "",
        "Name: Anna",
        "Email: anna@mail.com",
      ].join("\n"),
    );
    expect(bookingSubject(choices)).toBe("Booking request: Langtang Valley Trek from 12 Apr 2027");
  });
});
