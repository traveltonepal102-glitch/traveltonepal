import { describe, expect, it } from "vitest";

import { buildBookingMessage } from "./bookingMessage";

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

  it("is written in English on an English page, the day too", () => {
    const message = buildBookingMessage({ trekName: "Everest Base Camp Trek", days: 14, groupSize: "2 people", startDate: "2026-10-05", country: "Canada", requests: "An extra rest day", language: "en" });
    expect(message).toBe("Hello! I would like to book the Everest Base Camp Trek (14 days).\n\nCountry: Canada\nGroup size: 2 people\nStart date: Oct 5, 2026\nSpecial requests: An extra rest day");
  });
});
