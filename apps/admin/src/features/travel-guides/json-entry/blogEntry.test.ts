import { describe, expect, it } from "vitest";

import { readJsonEntry } from "@/features/json-entry/lib/readJsonEntry";

import { BLOG_ENTRY } from "./blogEntry";

const sample = BLOG_ENTRY.sample;
const sections = sample.sections as Record<string, unknown>[];

const problemsOf = (value: unknown) => {
  const result = readJsonEntry(JSON.stringify(value), BLOG_ENTRY, ["en", "de"]);
  return result.isOk ? [] : result.problems;
};

const withSection = (index: number, section: Record<string, unknown>) => ({ ...sample, sections: sections.map((each, at) => (at === index ? section : each)) });

describe("a blog post as JSON", () => {
  it("accepts the sample (a real guide)", () => {
    expect(problemsOf(sample)).toEqual([]);
  });

  it("names a section by its number and kind", () => {
    expect(problemsOf(withSection(2, { ...sections[2], heading: "" }))).toEqual(["Section 3 (Heading and text) › Heading · H2: is required."]);
  });

  it("refuses a kind of section the JSON can't hold, and one used twice", () => {
    expect(problemsOf(withSection(3, { type: "gallery", photoIds: [] }))[0]).toMatch(/^Section 4 › Type: must be one of "text", "paragraph"/);
    expect(problemsOf({ ...sample, sections: [...sections, sections[0]] })).toEqual(['Sections: can have only one "quick" section (Quick answer); it has 2.']);
  });

  it("suggests the right name for an unknown field inside a section", () => {
    expect(problemsOf(withSection(9, { ...sections[9], buttonTxt: "Ask" }))).toEqual(['Section 10 (WhatsApp and email box): unknown field "buttonTxt": did you mean "buttonText"?']);
  });

  it("checks that a table's rows line up and a cost total has its label", () => {
    const table = sections[1] as { rows: string[][] };
    expect(problemsOf(withSection(1, { ...table, rows: [...table.rows, ["only one cell"]] }))[0]).toMatch(/^Section 2 \(Table\) › Rows: every row needs the same number of cells/);
    expect(problemsOf(withSection(1, { type: "cost", rows: [{ item: "Permit", price: "USD 30" }], total: "USD 30" }))).toEqual(["Section 2 (Cost table) › Total line: give the total and its label together, or neither."]);
  });

  it("needs the 12 months with a months section", () => {
    const months = Array.from({ length: 12 }, () => ({ rating: "best" }));
    const withMonths = withSection(0, { type: "months", heading: "Month by month", view: "strip" });
    expect(problemsOf(withMonths)).toEqual(['Months: are needed with a "months" section (January to December).']);
    expect(problemsOf({ ...withMonths, months })).toEqual([]);
    expect(problemsOf({ ...withMonths, months: months.slice(1) })).toEqual(["Months: must have exactly 12 months (it has 11)."]);
  });
});
