import type { EntryType } from "@/features/json-entry/lib/entryFields";
import { sameLength } from "@/features/json-entry/lib/languageMatch";

import { TREK_BODY_GROUPS } from "./trekEntryBody";
import { TREK_RULES } from "./trekEntryRules";
import { TREK_TOP_GROUPS } from "./trekEntryTop";
import TREK_SAMPLE from "./trekSample.json";

/**
 * A trek as JSON (decided 2026-12-23): the words of the trek editor's sections, in its order and with its limits.
 * Ids (region, guides, similar treks, blog posts), photos, videos and files are never in it: they are added in
 * the editor. The sample is Mardi Trekking's Mardi Himal Trek, shortened.
 */
export const TREK_ENTRY: EntryType = {
  format: "ttn-trek/1",
  noun: "trek",
  groups: [...TREK_TOP_GROUPS, ...TREK_BODY_GROUPS],
  rules: TREK_RULES,
  sample: TREK_SAMPLE,
  sharedLists: "days and group prices",
  hasPrices: true,
  // Days and group prices are shared by every language (save_trek refuses a translation that changes them).
  matchMain: (main, other, mainName) => [
    ...sameLength(main, other, "itinerary", "Days", "day", mainName),
    ...sameLength(main, other, "groupPrices", "Group rates", "group size", mainName),
  ],
};
