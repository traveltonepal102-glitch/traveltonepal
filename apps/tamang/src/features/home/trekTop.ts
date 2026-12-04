import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { WebTrekPageRow, WebTrekRow } from "@ttn/site-data/database.types";
import { readPhotoBadges } from "@ttn/site-data/trekPageJson";

import { formatAltitude, formatDays } from "@/lib/format";
import { difficultyLabel } from "@/lib/i18n/sharedWords";

import { trailIconOf } from "./trailIconOf";
import type { HomeDay, HomeTrekTop } from "./types";
import { ROW_WORDS } from "./words/rowWords";

/** The higher of the trek's high point and its optional one ("4,984 m (Tserko Ri)"); "" when neither has an altitude. */
const maxAltitudeOf = (summary: WebTrekRow, page: WebTrekPageRow, language: SiteLanguage) => {
  const points = [
    { name: page.high_point.trim(), altitudeM: summary.max_altitude_m ?? 0 },
    { name: page.optional_high_point.trim(), altitudeM: page.optional_high_point_m ?? 0 },
  ].filter((point) => point.altitudeM > 0);
  const top = points.toSorted((a, b) => b.altitudeM - a.altitudeM)[0];
  if (!top) return "";
  const altitude = formatAltitude(top.altitudeM, language);
  return top.name ? `${altitude} (${top.name})` : altitude;
};

/** The start and finish ("Kathmandu / Thulosyabru"), then the highest night when it is somewhere else. */
const routeOf = (startFinish: string, days: readonly HomeDay[]) => {
  const ends = startFinish
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
  if (ends.length === 0) return "";
  const highestNight = days.filter((day) => day.place).toSorted((a, b) => b.nightAltitudeM - a.nightAltitudeM)[0]?.place;
  return [...ends, ...(highestNight && !ends.includes(highestNight) ? [highestNight] : [])].join(" → ");
};

/** The facts under the trek's title, from the trek editor; a blank one stays blank and is left out of the page. */
export const toHomeTrekTop = (summary: WebTrekRow, page: WebTrekPageRow, days: readonly HomeDay[], language: SiteLanguage): HomeTrekTop => {
  const dayCount = summary.days ?? days.length;
  const daysNote = page.days_note.trim();
  const difficulty = difficultyLabel(summary.difficulty, language);
  return {
    season: page.current_season.trim(),
    bestSeason: summary.season_label.trim(),
    grade: page.grade > 0 ? ROW_WORDS[language].grade(difficulty, page.grade) : difficulty,
    daysText: dayCount > 0 ? [formatDays(dayCount, language), daysNote].filter(Boolean).join(" · ") : "",
    maxAltitude: maxAltitudeOf(summary, page, language),
    route: routeOf(page.start_finish, days),
    badges: readPhotoBadges(page.photo_badges).map(({ label, icon, tone }) => ({ label, icon: trailIconOf(icon), tone })),
  };
};
