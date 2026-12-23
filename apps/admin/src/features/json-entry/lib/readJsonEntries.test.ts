import { describe, expect, it } from "vitest";

import { TREK_ENTRY } from "@/features/treks/json-entry/trekEntry";

import { isReadyToSave, readJsonEntries } from "./readJsonEntries";

const english = JSON.stringify(TREK_ENTRY.sample);
const german = JSON.stringify({ ...TREK_ENTRY.sample, language: "de", name: "Mardi-Himal-Trek" });

describe("the JSON of every website language", () => {
  it("needs the main language's JSON, and skips another left empty", () => {
    expect(readJsonEntries({ de: german }, TREK_ENTRY, ["en", "de"])).toEqual({ en: { isOk: false, problems: ["Paste the JSON first."] }, de: expect.objectContaining({ isOk: true }) });
    const mainOnly = readJsonEntries({ en: english, de: "  " }, TREK_ENTRY, ["en", "de"]);
    expect(Object.keys(mainOnly)).toEqual(["en"]);
    expect(isReadyToSave(mainOnly)).toBe(true);
  });

  it("reads each JSON for its own box's language", () => {
    const results = readJsonEntries({ en: english, de: german }, TREK_ENTRY, ["en", "de"]);
    expect([results.en?.isOk, results.de?.isOk]).toEqual([true, true]);
    expect(results.de?.isOk && results.de.values.name).toBe("Mardi-Himal-Trek");
    const swapped = readJsonEntries({ en: german, de: english }, TREK_ENTRY, ["en", "de"]);
    expect(isReadyToSave(swapped)).toBe(false);
  });

  it("refuses another language's group rates when they don't match the main language's", () => {
    const prices = TREK_ENTRY.sample.groupPrices as unknown[];
    const fewer = JSON.stringify({ ...JSON.parse(german), groupPrices: prices.slice(0, 4) });
    const results = readJsonEntries({ en: english, de: fewer }, TREK_ENTRY, ["en", "de"]);
    expect(results.de).toEqual({
      isOk: false,
      problems: ["Group rates: the English JSON has 5 group sizes and this one has 4. Every language has the same group sizes, in the same order: translate them, don't add or leave out any."],
    });
    expect(isReadyToSave(results)).toBe(false);
  });
});
