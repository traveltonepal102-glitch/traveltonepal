import { describe, expect, it, vi } from "vitest";

import { LEGAL_PAGES, legalPage, legalPagesIn } from "./legalPages";

// This website's code with English beside German (as once Sites offers it).
vi.mock("@ttn/config/sites", async (importOriginal) => ({ ...(await importOriginal<object>()), SITE_CODE_LANGUAGES: { everest: ["de", "en"] } }));

describe("the legal pages' menu", () => {
  it("links the German pages at their addresses without a prefix, in menu order", () => {
    expect(LEGAL_PAGES.map((page) => page.path)).toEqual(["/impressum", "/datenschutz", "/agb", "/cookies"]);
    expect(LEGAL_PAGES.map((page) => page.label)).toEqual(["Impressum", "Datenschutz", "AGB", "Cookie-Einstellungen"]);
    expect(legalPage("terms")).toMatchObject({ path: "/agb", isListed: true });
  });

  it("links the English pages at their English addresses, with English labels", () => {
    expect(legalPagesIn("en").map((page) => page.path)).toEqual(["/en/impressum", "/en/privacy", "/en/terms", "/en/cookies"]);
    expect(legalPagesIn("en").map((page) => page.label)).toEqual(["Impressum", "Privacy", "Terms", "Cookie settings"]);
    expect(legalPage("terms", "en")).toMatchObject({ path: "/en/terms", isListed: true });
  });

  it("lists the same pages for Google, with the same icons, in every language", () => {
    expect(legalPagesIn("en").map(({ isListed, icon }) => [isListed, icon])).toEqual(LEGAL_PAGES.map(({ isListed, icon }) => [isListed, icon]));
  });
});
