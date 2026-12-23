import { describe, expect, it } from "vitest";

import { BLOG_ENTRY } from "@/features/travel-guides/json-entry/blogEntry";
import { TREK_ENTRY } from "@/features/treks/json-entry/trekEntry";

import { claudeInstructions } from "./claudeInstructions";
import type { EntryField, EntryType } from "./entryFields";
import { allFields } from "./entryFields";

/** Every key Claude may write, lists' and sections' inner fields too. */
const keysOf = (fields: readonly EntryField[]): string[] =>
  fields.flatMap((field) => [
    field.key,
    ...(field.kind === "list" ? keysOf(field.fields) : []),
    ...(field.kind === "sections" ? field.sectionKinds.flatMap((kind) => keysOf(kind.fields)) : []),
  ]);

describe.each([
  ["trek", TREK_ENTRY],
  ["blog post", BLOG_ENTRY],
] as [string, EntryType][])("instructions for a %s", (_noun, type) => {
  const text = claudeInstructions(type, { siteName: "Trek Langtang", language: "de", currency: "EUR", main: { language: "en", currency: "USD" } });

  it("names every field", () => {
    const missing = [...new Set(keysOf(allFields(type)))].filter((key) => !text.includes(`"${key}"`));
    expect(missing).toEqual([]);
  });

  it("has the sample in the chosen language, then a reminder of the hard rules", () => {
    const sample = text.slice(text.indexOf("{\n"), text.lastIndexOf("\n}") + 2);
    expect(JSON.parse(sample)).toEqual({ ...type.sample, language: "de" });
    expect(text.slice(text.lastIndexOf("\n}"))).toContain("Reminder: every text must stay under its HARD LIMIT");
  });

  it("gives each limit with a lower number to aim for, and closes every list of choices", () => {
    const fields = allFields(type);
    const firstText = fields.find((field) => field.kind === "text");
    const firstChoice = fields.find((field) => field.kind === "choice");
    if (firstText?.kind !== "text" || firstChoice?.kind !== "choice") throw new Error("Each type has a text and a choice field");
    expect(text).toContain(`"${firstText.key}" (required): ${firstText.label}. text, HARD LIMIT ${firstText.max} characters, aim for ${Math.floor(firstText.max * 0.85)} or fewer.`);
    expect(text).toContain(`"${firstChoice.key}"`);
    expect(text).toContain(`ONLY one of these values, nothing else: "${firstChoice.options[0].value}"`);
  });

  it("asks for the website's currency and language", () => {
    expect(text).toContain("per person in Euros (€)");
    expect(text).toContain("Write every text in German.");
  });

  it("asks another language's JSON to keep the main language's lists, and the main language's not", () => {
    expect(text).toContain(`This is the German version of a ${type.noun} that also has a JSON in English.`);
    expect(text).toContain(`keep exactly the same ${type.sharedLists}, in the same order`);
    const main = claudeInstructions(type, { siteName: "Trek Langtang", language: "en", currency: "USD", main: { language: "en", currency: "USD" } });
    expect(main).not.toContain("9. This is the");
  });
});
