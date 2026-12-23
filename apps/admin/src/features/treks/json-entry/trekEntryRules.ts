import type { EntryIssue, EntryValues } from "@/features/json-entry/lib/entryFields";
import { bothOrNeither, slugRule } from "@/features/json-entry/lib/entryRules";

import { difficultyOf } from "../constants";
import type { TrekDifficulty } from "../types";

type Day = { sleepAltitudeM: number; topAltitudeM?: number; highPlace?: string };
type GroupPrice = { isDefault?: boolean };

/** Easy is grade 1 or 2; the other levels have one grade each (as the editor checks). */
const gradeRule = ({ difficulty, grade }: EntryValues): EntryIssue[] => {
  const { grades, label } = difficultyOf(difficulty as TrekDifficulty);
  return grades.includes(grade as number) ? [] : [{ path: ["grade"], message: `for ${label} the grade is ${grades.join(" or ")} (it says ${String(grade)})` }];
};

/** A day's highest point is only for a day that goes higher than where you sleep, and then it has a name. */
const dayRule = ({ itinerary }: EntryValues): EntryIssue[] =>
  ((itinerary as Day[] | undefined) ?? []).flatMap((day, index) => {
    if (day.topAltitudeM === undefined) return day.highPlace ? [{ path: ["itinerary", index, "highPlace"], message: 'give it only with "topAltitudeM" (the highest point today)' }] : [];
    if (day.topAltitudeM <= day.sleepAltitudeM) return [{ path: ["itinerary", index, "topAltitudeM"], message: "give it only when the day goes higher than the sleep altitude; leave it out otherwise" }];
    return day.highPlace ? [] : [{ path: ["itinerary", index, "highPlace"], message: 'is required with "topAltitudeM": name the highest point, e.g. "Larkya La"' }];
  });

/** Without days, the trip facts must give the length and the highest point. */
const lengthRule = ({ itinerary, days, maxAltitudeM }: EntryValues): EntryIssue[] => {
  if ((itinerary as Day[] | undefined)?.length) return [];
  return [
    ...(days === undefined ? [{ path: ["days"], message: "is required when there are no itinerary days" }] : []),
    ...(maxAltitudeM === undefined ? [{ path: ["maxAltitudeM"], message: "is required when there are no itinerary days" }] : []),
  ];
};

/** With any group sizes, exactly one is "Most popular" (it is the trek's "From" price). */
const priceRule = ({ groupPrices }: EntryValues): EntryIssue[] => {
  const prices = (groupPrices as GroupPrice[] | undefined) ?? [];
  const defaults = prices.filter((price) => price.isDefault).length;
  return !prices.length || defaults === 1 ? [] : [{ path: ["groupPrices"], message: `mark exactly one group size as most popular ("isDefault": true); ${defaults} are` }];
};

/** The food budget is a range: the lower amount first. */
const mealBudgetRule = ({ mealBudgetMin, mealBudgetMax }: EntryValues): EntryIssue[] =>
  typeof mealBudgetMin === "number" && typeof mealBudgetMax === "number" && mealBudgetMin > mealBudgetMax ? [{ path: ["mealBudgetMax"], message: "can't be lower than the daily food cost from" }] : [];

/** A trail update says when the trail was checked ("Updated 12 Nov 2026"). */
const trailUpdateRule = ({ trailUpdate, trailUpdateOn }: EntryValues): EntryIssue[] =>
  trailUpdate && !trailUpdateOn ? [{ path: ["trailUpdateOn"], message: "is required with the trail update" }] : [];

/** The trek editor's own checks across fields, so a JSON that passes here also passes its Save. */
export const TREK_RULES = [
  slugRule("slug"),
  gradeRule,
  dayRule,
  lengthRule,
  priceRule,
  bothOrNeither("optionalHighPoint", "optionalHighPointM", "give the side trip's name and its altitude together, or neither"),
  bothOrNeither("mealBudgetMin", "mealBudgetMax", "give both daily food costs, or neither"),
  mealBudgetRule,
  trailUpdateRule,
];
