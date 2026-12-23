import { SITE_LANGUAGES } from "@ttn/config/siteLanguage";
import { describe, expect, it } from "vitest";

import { MAX_ENTRY_LENGTH, readJsonEntry } from "@/features/json-entry/lib/readJsonEntry";

import { TREK_ENTRY } from "./trekEntry";

const read = (value: unknown, language: "en" | "de" = "en") => readJsonEntry(typeof value === "string" ? value : JSON.stringify(value), TREK_ENTRY, language);

const problemsOf = (value: unknown) => {
  const result = read(value);
  return result.isOk ? [] : result.problems;
};

const sample = TREK_ENTRY.sample;
const days = sample.itinerary as Record<string, unknown>[];

describe("a trek as JSON", () => {
  it("accepts the sample (a real trek) and turns its formatted text into rich text", () => {
    const result = read(sample);
    expect(result.isOk ? [] : result.problems).toEqual([]);
    if (!result.isOk) return;
    expect(result.language).toBe("en");
    expect(result.values.introduction).toMatchObject({ type: "doc" });
    expect((result.values.itinerary as unknown[]).length).toBe(days.length);
  });

  it("names a field that is too long by the editor's labels, with its length", () => {
    const long = { ...sample, itinerary: days.map((day, index) => (index === 1 ? { ...day, title: "x".repeat(170) } : day)) };
    expect(problemsOf(long)).toEqual(["Day 2 › Day title · H3: use 160 characters or fewer (it has 170)."]);
  });

  it("suggests the right name for an unknown field", () => {
    const { summary, ...rest } = sample;
    expect(problemsOf({ ...rest, sumary: summary })).toEqual(['Unknown field "sumary": did you mean "summary"?']);
  });

  it("reports a missing required field and a wrong choice", () => {
    expect(problemsOf({ ...sample, name: undefined, difficulty: "hard" })).toEqual(["Trek name: is required.", 'Difficulty: must be one of "easy", "moderate", "challenging", "strenuous".']);
  });

  it("checks across fields as the editor does", () => {
    expect(problemsOf({ ...sample, grade: 5 })).toEqual(["Grade: for Moderate the grade is 3 (it says 5)."]);
    const prices = (sample.groupPrices as Record<string, unknown>[]).map((price) => ({ ...price, isDefault: true }));
    expect(problemsOf({ ...sample, groupPrices: prices })[0]).toMatch(/^Group rates: mark exactly one group size as most popular/);
    expect(problemsOf({ ...sample, slug: "Mardi Himal" })[0]).toMatch(/^Web address: use lowercase letters/);
  });

  it("refuses unsafe links and photos in formatted text", () => {
    expect(problemsOf({ ...sample, introduction: "See [this](javascript:alert(1))." })[0]).toMatch(/^Introduction: the link "javascript:alert\(1" can't be used/);
    expect(problemsOf({ ...sample, introduction: "![A view](photo.jpg)" })).toEqual(["Introduction: photos can't be added in the JSON: add them in the editor after saving."]);
  });

  it("checks the format, the language and the JSON itself first", () => {
    expect(problemsOf({ ...sample, format: "ttn-blog/1" })).toEqual(['"format" must be "ttn-trek/1" for a trek (it says "ttn-blog/1").']);
    expect(problemsOf({ ...sample, language: "de" })[0]).toBe('This is the English JSON, so "language" must be "en" (it says "de"). Paste each language\'s JSON in its own tab.');
    expect(read({ ...sample, language: "de" }, "de").isOk).toBe(true);
    expect(problemsOf('{ "format": "ttn-trek/1", }')[0]).toMatch(/^This isn't valid JSON/);
    expect(problemsOf("")).toEqual(["Paste the JSON first."]);
  });

  it("reads JSON that Claude wrapped in a code fence", () => {
    expect(read(`\`\`\`json\n${JSON.stringify(sample)}\n\`\`\``).isOk).toBe(true);
  });

  it("refuses a paste too long to send to Save as draft", () => {
    const tooLong = JSON.stringify({ ...sample, notes: "x".repeat(MAX_ENTRY_LENGTH) });
    expect(problemsOf(tooLong)).toEqual([`This is too long to be one trek (${tooLong.length} characters; up to ${MAX_ENTRY_LENGTH}).`]);
    // One JSON per language goes in one save: even at 3 bytes a character they fit the 1 MB a Server Action accepts.
    expect(MAX_ENTRY_LENGTH * 3 * SITE_LANGUAGES.length).toBeLessThan(1024 * 1024);
  });
});
