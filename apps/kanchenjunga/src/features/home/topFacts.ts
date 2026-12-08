import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { WebTrekPageRow, WebTrekRow } from "@ttn/site-data/database.types";
import { readPhotoBadges } from "@ttn/site-data/trekPageJson";

import { formatAltitude, formatDays } from "@/lib/format";
import { difficultyLabel } from "@/lib/i18n/sharedWords";

import { trailIconOf } from "./trailIconOf";
import type { HomeBadge, HomeTopFact } from "./types";
import { ROW_WORDS } from "./words/rowWords";

/** The grade bars show only for a grade the trek editor set (1–5). */
const gradeOf = (grade: number) => (Number.isInteger(grade) && grade >= 1 && grade <= 5 ? grade : undefined);

/**
 * The facts along the bottom of the hero (design: Home, the facts strip): how long, how hard (with the grade), how high
 * (with the place), when and where from. A fact whose value the admin left blank is left out; a blank note is "".
 */
export const toTopFacts = (summary: WebTrekRow, page: WebTrekPageRow, language: SiteLanguage): HomeTopFact[] => {
  const labels = ROW_WORDS[language].facts;
  const grade = gradeOf(page.grade);
  const facts: HomeTopFact[] = [
    { icon: "calendar", label: labels.duration, value: summary.days ? formatDays(summary.days, language) : "", note: page.days_note.trim() },
    { icon: "trend", label: labels.difficulty, value: difficultyLabel(summary.difficulty, language), note: grade ? labels.grade(grade) : "", grade },
    { icon: "mountain", label: labels.highestPoint, value: summary.max_altitude_m ? formatAltitude(summary.max_altitude_m, language) : "", note: page.high_point.trim() },
    { icon: "sun", label: labels.bestSeason, value: summary.season_label.trim(), note: page.current_season.trim() },
    { icon: "route", label: labels.startFinish, value: page.start_finish.trim(), note: "" },
  ];
  return facts.filter((fact) => fact.value);
};

/** The trek editor's photo badges, with this website's icons. */
export const toBadges = (page: WebTrekPageRow): HomeBadge[] => readPhotoBadges(page.photo_badges).map(({ label, icon }) => ({ label, icon: trailIconOf(icon) }));
