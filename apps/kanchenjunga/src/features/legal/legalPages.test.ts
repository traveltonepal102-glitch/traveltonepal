import { describe, expect, it } from "vitest";

import { LEGAL_PAGES, legalPage, legalPagesIn, sectionNumber } from "./legalPages";

describe("the legal pages' menu", () => {
  it("links the English pages at their own addresses, in menu order", () => {
    expect(LEGAL_PAGES.map((page) => page.path)).toEqual(["/terms", "/privacy", "/cookies", "/impressum"]);
    expect(LEGAL_PAGES.map((page) => page.label)).toEqual(["Booking terms", "Privacy", "Cookie settings", "Impressum"]);
  });

  it("links the German pages at their German addresses, with German labels", () => {
    expect(legalPagesIn("de").map((page) => page.path)).toEqual(["/de/agb", "/de/datenschutz", "/de/cookies", "/de/impressum"]);
    expect(legalPagesIn("de").map((page) => page.label)).toEqual(["AGB", "Datenschutz", "Cookie-Einstellungen", "Impressum"]);
  });

  it("numbers the sections with two digits", () => {
    expect([0, 8, 11].map(sectionNumber)).toEqual(["01", "09", "12"]);
  });

  it("lists the same pages for Google, with the same icons, in every language", () => {
    expect(legalPagesIn("de").map(({ isListed, icon }) => [isListed, icon])).toEqual(LEGAL_PAGES.map(({ isListed, icon }) => [isListed, icon]));
    expect(legalPage("privacy", "de")).toMatchObject({ path: "/de/datenschutz", isListed: true });
  });
});
