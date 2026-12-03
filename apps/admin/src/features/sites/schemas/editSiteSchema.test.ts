import { describe, expect, it } from "vitest";

import { editSiteSchema } from "./editSiteSchema";

describe("editSiteSchema", () => {
  it("reads the switch: on when sent, off when not", () => {
    expect(editSiteSchema.parse({ name: "Manaslu Trek", url: "https://manaslutrek.com", isLive: "on", extraLanguages: [], languageCurrencies: {} }).isLive).toBe(true);
    expect(editSiteSchema.parse({ name: "Manaslu Trek", url: "", isLive: "", extraLanguages: [], languageCurrencies: {} }).isLive).toBe(false);
  });

  it("needs an address before the site goes live", () => {
    const result = editSiteSchema.safeParse({ name: "Manaslu Trek", url: "", isLive: "on", extraLanguages: [], languageCurrencies: {} });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["url"]);
  });

  it("takes a language and currency only when sent (a live site sends none)", () => {
    expect(editSiteSchema.parse({ name: "Annapurna Trekking", url: "", isLive: "", language: "de", currency: "EUR", extraLanguages: [], languageCurrencies: {} })).toMatchObject({ language: "de", currency: "EUR" });
    expect(editSiteSchema.parse({ name: "Manaslu Trek", url: "", isLive: "", extraLanguages: [], languageCurrencies: {} }).language).toBeUndefined();
    expect(editSiteSchema.safeParse({ name: "Manaslu Trek", url: "", isLive: "", language: "fr", extraLanguages: [], languageCurrencies: {} }).success).toBe(false);
  });

  it("reads the other languages, each once, and refuses one that doesn't exist", () => {
    const multi = { name: "Trek Langtang", url: "", isLive: "", languageMode: "multi" };
    expect(editSiteSchema.parse({ ...multi, extraLanguages: ["de", "de"], languageCurrencies: { de: "EUR" } })).toMatchObject({ extraLanguages: ["de"], languageCurrencies: { de: "EUR" } });
    expect(editSiteSchema.safeParse({ ...multi, extraLanguages: ["fr"], languageCurrencies: {} }).success).toBe(false);
    expect(editSiteSchema.safeParse({ ...multi, extraLanguages: ["de"], languageCurrencies: { de: "GBP" } }).success).toBe(false);
  });

  it("keeps no other language for \"One language\", whatever else the form sent", () => {
    const single = editSiteSchema.parse({ name: "Trek Langtang", url: "", isLive: "", languageMode: "single", extraLanguages: ["de"], languageCurrencies: { de: "EUR" } });
    expect(single).toMatchObject({ extraLanguages: [], languageCurrencies: {} });
  });

  it("checks the name and the address like Add a site", () => {
    expect(editSiteSchema.safeParse({ name: " ", url: "", isLive: "", extraLanguages: [], languageCurrencies: {} }).success).toBe(false);
    expect(editSiteSchema.safeParse({ name: "Manaslu Trek", url: "https://manaslutrek.com/treks", isLive: "", extraLanguages: [], languageCurrencies: {} }).success).toBe(false);
  });
});
