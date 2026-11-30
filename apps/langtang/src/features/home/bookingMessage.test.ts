import { describe, expect, it } from "vitest";

import { buildBookingMessage } from "./bookingMessage";

describe("the booking message", () => {
  it("names the trek, the group and the day", () => {
    expect(buildBookingMessage({ trekName: "Manaslu Circuit Trek", days: 13, groupSize: "3–5 people", startDate: "2026-10-05", language: "en" })).toBe(
      "Hello! I would like to book the Manaslu Circuit Trek (13 days).\n\nGroup size: 3–5 people\nStart date: 5 Oct 2026",
    );
  });

  it("adds what the request form asks, leaving out what is blank", () => {
    const message = buildBookingMessage({ trekName: "Manaslu Circuit Trek", days: 13, groupSize: "2 travellers", startDate: "", name: " Anna ", country: "", requests: "An extra rest day", language: "en" });
    expect(message).toBe("Hello! I would like to book the Manaslu Circuit Trek (13 days).\n\nName: Anna\nGroup size: 2 travellers\nSpecial requests: An extra rest day");
  });

  it("doesn't fail on a five-digit year", () => {
    expect(buildBookingMessage({ trekName: "Manaslu Circuit Trek", days: 1, groupSize: "2 travellers", startDate: "12027-04-12", language: "en" })).toBe("Hello! I would like to book the Manaslu Circuit Trek (1 day).\n\nGroup size: 2 travellers\nStart date: 12027-04-12");
  });

  it("leaves the day out until one is chosen", () => {
    expect(buildBookingMessage({ trekName: "Manaslu Circuit Trek", days: 13, groupSize: "2 people", startDate: "", language: "en" })).not.toContain("Start date");
  });

  it("adds the email and WhatsApp number the enquiry form asks for", () => {
    const message = buildBookingMessage({ trekName: "Langtang Valley Trek", days: 8, groupSize: "2 travellers", startDate: "", name: "Anna", email: " anna@mail.com ", phone: "+49 170 1234567", language: "en" });
    expect(message).toBe("Hello! I would like to book the Langtang Valley Trek (8 days).\n\nName: Anna\nEmail: anna@mail.com\nWhatsApp: +49 170 1234567\nGroup size: 2 travellers");
  });

  it("is written in German on a German page", () => {
    const message = buildBookingMessage({ trekName: "Langtang Valley Trek", days: 8, groupSize: "3 Reisende", startDate: "2026-10-05", name: "Anna", email: "anna@mail.com", country: "Deutschland", requests: "Ein Ruhetag", language: "de" });
    expect(message).toBe("Hallo! Ich möchte den Langtang Valley Trek buchen (8 Tage).\n\nName: Anna\nE-Mail: anna@mail.com\nLand: Deutschland\nGruppengröße: 3 Reisende\nStartdatum: 5. Okt. 2026\nBesondere Wünsche: Ein Ruhetag");
  });
});
