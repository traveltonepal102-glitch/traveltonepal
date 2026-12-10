import { describe, expect, it } from "vitest";

import { LEGAL_PAGES, legalPage, legalPagesIn } from "./legalPages";

describe("the legal pages' menu", () => {
  it("links the English pages at their own addresses, in the pills' order", () => {
    expect(LEGAL_PAGES.map((page) => page.path)).toEqual(["/terms/", "/privacy/", "/cookies/", "/impressum/"]);
    expect(LEGAL_PAGES.map((page) => page.label)).toEqual(["Booking terms", "Privacy", "Cookies", "Impressum"]);
  });

  it("links the German pages at their German addresses, with German labels", () => {
    expect(legalPagesIn("de").map((page) => page.path)).toEqual(["/de/agb/", "/de/datenschutz/", "/de/cookies/", "/de/impressum/"]);
    expect(legalPagesIn("de").map((page) => page.label)).toEqual(["AGB", "Datenschutz", "Cookie-Einstellungen", "Impressum"]);
  });

  it("lists the same pages for Google in every language", () => {
    expect(legalPagesIn("de").map((page) => page.isListed)).toEqual(LEGAL_PAGES.map((page) => page.isListed));
    expect(legalPage("privacy", "de")).toMatchObject({ path: "/de/datenschutz/", isListed: true });
  });
});
