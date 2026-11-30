import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { WebTravelGuideRow, WebTrekRow } from "@ttn/site-data/database.types";

import { defineWords } from "./words";

/**
 * Words several features use (the home page, the trek pages, the blogs): a travel guide's topic, a trek's difficulty and
 * a guide's reading time. German, the main language, first.
 */
const SHARED_WORDS = defineWords({
  de: {
    topics: { planning: "Planung", "best-time": "Beste Reisezeit", health: "Gesundheit und Sicherheit", gear: "Ausrüstung und Packliste" } as Record<WebTravelGuideRow["topic"], string>,
    difficulty: { easy: "Leicht", moderate: "Mittel", challenging: "Anspruchsvoll", strenuous: "Sehr anspruchsvoll" } as Record<WebTrekRow["difficulty"], string>,
    minRead: (minutes: number) => `${minutes} Min. Lesezeit`,
  },
  en: {
    topics: { planning: "Planning", "best-time": "Best time to trek", health: "Health and safety", gear: "Gear and packing" },
    difficulty: { easy: "Easy", moderate: "Moderate", challenging: "Challenging", strenuous: "Strenuous" },
    minRead: (minutes: number) => `${minutes} min read`,
  },
});

/** A travel guide's topic in `language` ("Planung", "Planning"). */
export const guideTopicLabel = (topic: WebTravelGuideRow["topic"], language: SiteLanguage) => SHARED_WORDS[language].topics[topic];

/** A trek's difficulty in `language` ("Anspruchsvoll", "Challenging"). */
export const difficultyLabel = (difficulty: WebTrekRow["difficulty"], language: SiteLanguage) => SHARED_WORDS[language].difficulty[difficulty];

/** "4 Min. Lesezeit" / "4 min read". */
export const minReadLabel = (minutes: number, language: SiteLanguage) => SHARED_WORDS[language].minRead(minutes);
