import { describe, expect, it, vi } from "vitest";

import { LEGAL_PAGES, legalPage, legalPagesIn } from "./legalPages";

// This website's code has words in English and German (whatever Sites turns on for it yet).
vi.mock("@ttn/config/sites", async (importOriginal) => ({ ...(await importOriginal<object>()), SITE_CODE_LANGUAGES: { mardi: ["en", "de"] } }));

describe("the legal pages' tabs", () => {
  it("links the English pages at their own addresses, in the design's order", () => {
    expect(LEGAL_PAGES.map((page) => page.path)).toEqual(["/terms", "/privacy", "/cookies", "/impressum"]);
    expect(LEGAL_PAGES.map((page) => page.label)).toEqual(["Terms", "Privacy policy", "Cookie settings", "Impressum"]);
  });

  it("links the German pages at their German addresses, with German labels", () => {
    expect(legalPagesIn("de").map((page) => page.path)).toEqual(["/de/agb", "/de/datenschutz", "/de/cookies", "/de/impressum"]);
    expect(legalPagesIn("de").map((page) => page.label)).toEqual(["AGB", "Datenschutz", "Cookie-Einstellungen", "Impressum"]);
  });

  it("lists the same pages for Google and asks the same questions in every language", () => {
    const shape = (language: "en" | "de") => legalPagesIn(language).map(({ isListed, question }) => [isListed, question?.hasWhatsApp]);
    expect(shape("de")).toEqual(shape("en"));
    expect(legalPage("privacy", "de")).toMatchObject({ path: "/de/datenschutz", isListed: true, question: { heading: "Fragen zu Ihren Daten?" } });
    expect(legalPage("cookies", "de").question).toBeUndefined();
  });
});
