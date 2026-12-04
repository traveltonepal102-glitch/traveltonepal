import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { HomeOverviewFact } from "./types";
import { ROW_WORDS } from "./words/rowWords";

/** The trek editor's values the overview can show, already written out ("7 days (Kathmandu return)", "3,165 m (Nagthali)"). */
export type OverviewValues = {
  duration: string;
  highestPoint: string;
  difficulty: string;
  bestSeason: string;
  stay: string;
  startFinish: string;
  walking: string;
  distance: string;
  transport: string;
  guideRatio: string;
};

/** The design's six first (duration, highest point, difficulty, best months, nights, start and end), then the others to fill a blank. */
const ORDER: readonly (keyof OverviewValues)[] = ["duration", "highestPoint", "difficulty", "bestSeason", "stay", "startFinish", "walking", "distance", "transport", "guideRatio"];

/** The facts grid has two rows of three. */
const SHOWN = 6;

/** The overview's facts grid (design: Main, Overview): up to six of the facts the trek editor filled in, blank ones left out. */
export const toOverviewFacts = (values: OverviewValues, language: SiteLanguage): HomeOverviewFact[] => {
  const labels = ROW_WORDS[language].overview;
  return ORDER.flatMap((key) => {
    const value = values[key].trim();
    return value ? [{ label: labels[key], value }] : [];
  }).slice(0, SHOWN);
};
