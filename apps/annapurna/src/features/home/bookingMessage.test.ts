import { describe, expect, it } from "vitest";

import { buildBookingMessage, formatStartDate } from "./bookingMessage";

describe("the booking message", () => {
  it("names the trek, the group and the day", () => {
    expect(buildBookingMessage({ trekName: "Manaslu Circuit Trek", days: 13, groupSize: "3–5 Personen", startDate: "2026-10-05", language: "de" })).toBe(
      "Hallo! Ich möchte den Manaslu Circuit Trek buchen (13 Tage).\n\nGruppengröße: 3–5 Personen\nStartdatum: 5. Okt. 2026",
    );
  });

  it("adds what the request form asks, leaving out what is blank", () => {
    const message = buildBookingMessage({ trekName: "Manaslu Circuit Trek", days: 13, groupSize: "2 Personen", startDate: "", name: " Anna ", country: "", requests: "Ein zusätzlicher Ruhetag", language: "de" });
    expect(message).toBe("Hallo! Ich möchte den Manaslu Circuit Trek buchen (13 Tage).\n\nName: Anna\nGruppengröße: 2 Personen\nBesondere Wünsche: Ein zusätzlicher Ruhetag");
  });

  it("doesn't fail on a five-digit year", () => {
    expect(buildBookingMessage({ trekName: "Manaslu Circuit Trek", days: 1, groupSize: "2 Personen", startDate: "12027-04-12", language: "de" })).toBe("Hallo! Ich möchte den Manaslu Circuit Trek buchen (1 Tag).\n\nGruppengröße: 2 Personen\nStartdatum: 12027-04-12");
  });

  it("leaves the day out until one is chosen", () => {
    expect(buildBookingMessage({ trekName: "Manaslu Circuit Trek", days: 13, groupSize: "2 Personen", startDate: "", language: "de" })).not.toContain("Startdatum");
  });

  it("is written in English on an English page", () => {
    const message = buildBookingMessage({ trekName: "Mardi Himal Trek", days: 1, groupSize: "3–5 people", startDate: "2026-10-05", country: "UK", requests: "A rest day", language: "en" });
    expect(message).toBe("Hello! I would like to book the Mardi Himal Trek (1 day).\n\nCountry: UK\nGroup size: 3–5 people\nStart date: Oct 5, 2026\nSpecial requests: A rest day");
  });
});

describe("the start date", () => {
  it("is written the way the page's language writes a day, German by default", () => {
    expect(formatStartDate("2026-10-05")).toBe("5. Okt. 2026");
    expect(formatStartDate("2026-10-05", "en")).toBe("Oct 5, 2026");
  });
});
