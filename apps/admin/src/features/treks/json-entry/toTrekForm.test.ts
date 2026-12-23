import { describe, expect, it } from "vitest";

import { readJsonEntry } from "@/features/json-entry/lib/readJsonEntry";

import { EMPTY_TREK_VALUES } from "../constants";
import { trekSchema } from "../schemas/trekSchema";
import { TREK_ENTRY } from "./trekEntry";
import { toTrekForm } from "./toTrekForm";

const REGION_ID = "8b0e6a0c-6f3a-4d3e-9a59-1f2f1d6b7a10";
const REGION_MONTHS = Array.from({ length: 12 }, () => "possible" as const);

/** The trek JSON as the editor's schema reads it after the JSON check. */
const editorValuesOf = (json: Record<string, unknown>) => {
  const entry = readJsonEntry(JSON.stringify(json), TREK_ENTRY, ["en"]);
  if (!entry.isOk) throw new Error(entry.problems.join("\n"));
  return trekSchema.safeParse(toTrekForm(entry.values, { regionId: REGION_ID, regionMonths: REGION_MONTHS }));
};

describe("a trek JSON saved as a draft", () => {
  const sample = TREK_ENTRY.sample;

  it("passes the trek editor's own checks, as a draft in the picked region", () => {
    const parsed = editorValuesOf(sample);
    if (!parsed.success) throw new Error(JSON.stringify(parsed.error.issues, null, 2));
    const trek = parsed.data;
    expect(trek).toMatchObject({ name: sample.name, slug: sample.slug, status: "draft", regionId: REGION_ID, days: 3, grade: sample.grade });
    expect(trek.itinerary.map((day) => day.title)).toEqual((sample.itinerary as { title: string }[]).map((day) => day.title));
    expect(trek.groupPrices.map((price) => price.priceUsd)).toEqual((sample.groupPrices as { price: number }[]).map((price) => price.price));
    expect(trek.groupPrices.filter((price) => price.isDefault)).toHaveLength(1);
    expect(trek.faqs).toHaveLength((sample.faqs as unknown[]).length);
    expect(trek.monthRatings).toEqual(sample.monthRatings);
    expect(trek.hiddenSharedSections).toEqual([]);
    expect(trek.introduction.content.length).toBeGreaterThan(0);
  });

  it("starts what the JSON leaves out as a new trek does, the months from the region", () => {
    // Left out of the JSON (undefined is dropped when it is written).
    const parsed = editorValuesOf({ ...sample, monthRatings: undefined, pricingIntro: undefined });
    if (!parsed.success) throw new Error(JSON.stringify(parsed.error.issues, null, 2));
    expect(parsed.data.monthRatings).toEqual(REGION_MONTHS);
    expect(parsed.data.pricingIntro).toBe(EMPTY_TREK_VALUES.pricingIntro);
  });
});
