import { describe, expect, it, vi } from "vitest";

import { LEGAL_PAGES, legalPage, legalPagesIn } from "./legalPages";

// This website's code has words in English and German (whatever Sites turns on for it yet).
vi.mock("@ttn/config/sites", async (importOriginal) => ({ ...(await importOriginal<object>()), SITE_CODE_LANGUAGES: { manaslu: ["en", "de"] } }));

describe("the legal pages' menu", () => {
  it("links the English pages at their own addresses, in menu order", () => {
    expect(LEGAL_PAGES.map((page) => page.path)).toEqual(["/terms", "/privacy", "/impressum", "/cookies"]);
    expect(LEGAL_PAGES.map((page) => page.label)).toEqual(["Terms and booking", "Privacy", "Impressum", "Cookie settings"]);
  });

  it("links the German pages at their German addresses, with German labels", () => {
    expect(legalPagesIn("de").map((page) => page.path)).toEqual(["/de/agb", "/de/datenschutz", "/de/impressum", "/de/cookies"]);
    expect(legalPagesIn("de").map((page) => page.label)).toEqual(["AGB und Buchung", "Datenschutz", "Impressum", "Cookie-Einstellungen"]);
  });

  it("lists the same pages for Google, with the same icons, in every language", () => {
    expect(legalPagesIn("de").map(({ isListed, icon }) => [isListed, icon])).toEqual(LEGAL_PAGES.map(({ isListed, icon }) => [isListed, icon]));
    expect(legalPage("privacy", "de")).toMatchObject({ path: "/de/datenschutz", isListed: true });
  });
});
