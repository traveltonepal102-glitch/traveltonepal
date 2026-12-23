import { choice, choices, date, list, markdown, number, optionsOf, plainOptions, text } from "@/features/json-entry/lib/entryFields";
import type { EntryGroup } from "@/features/json-entry/lib/entryFields";
import { MAX_SLUG_LENGTH } from "@/utils/slugify";

import { BADGE_ICONS, DIFFICULTIES, MAX_HIGHLIGHTS, MAX_PHOTO_BADGES, MAX_SUITABILITY_POINTS, PROTECTED_AREAS, SEASON_OPTIONS, TAG_OPTIONS, TREK_LIMITS as LIMIT } from "../constants";

/** A titled point (highlights, "Is this trek for you?", what's included…): both parts, as the editor asks. */
export const pointFields = () => [text("title", "Title", LIMIT.pointTitle, { isRequired: true }), text("text", "Text", LIMIT.pointText, { isRequired: true })];

const heading = (key: string) => text(key, "Section heading", LIMIT.heading);

/** The trek editor's first sections, in its order: top of the page, introduction, key facts, highlights, fit. */
export const TREK_TOP_GROUPS: EntryGroup[] = [
  {
    label: "Top of the page",
    fields: [
      text("name", "Trek name", LIMIT.name, { isRequired: true, hint: 'e.g. "5 Day Mardi Himal Trek".' }),
      text("slug", "Web address", MAX_SLUG_LENGTH, { isRequired: true, hint: 'Lowercase words joined by "-", e.g. "mardi-himal-trek".' }),
      text("headline", "Big heading at the top", LIMIT.headline),
      text("shortName", "Short name", LIMIT.shortName, { hint: "Used in menus and short labels." }),
      text("category", "Tag 1 · Trek style", LIMIT.category, { hint: 'e.g. "Short ridge trek".' }),
      choice("protectedArea", "Tag 2 · Park or protected area", plainOptions(PROTECTED_AREAS)),
      text("currentSeason", "Season", LIMIT.currentSeason, { hint: 'e.g. "2026/2027".' }),
      text("daysNote", "After the days", LIMIT.daysNote, { hint: 'e.g. "Pokhara return".' }),
      text("highPoint", "Name of the highest point", LIMIT.highPoint),
      text("optionalHighPoint", "Higher side trip", LIMIT.highPoint, { hint: "Only with its altitude." }),
      number("optionalHighPointM", "Side trip's altitude (m)", 500, 9000),
      text("trailUpdate", "Trail update", LIMIT.trailUpdate, { hint: "A short note about the trail now (a closed bridge…). Only with the day it was checked." }),
      date("trailUpdateOn", "Trail last checked"),
      text("summary", "Short summary", LIMIT.summary, { hint: `For the trek cards; about ${LIMIT.summaryRecommended} characters.` }),
      text("cardBadge", "Label on the card photo", LIMIT.cardBadge),
      list(
        "photoBadges",
        "Badges on the photos",
        "Badge",
        [
          text("label", "Badge text", LIMIT.badgeLabel, { isRequired: true }),
          choice("icon", "Icon", optionsOf(BADGE_ICONS), { isRequired: true }),
          choice("tone", "Color", [{ value: "brand", label: "Blue" }, { value: "green", label: "Green" }], { isRequired: true }),
        ],
        MAX_PHOTO_BADGES,
      ),
    ],
  },
  {
    label: "Introduction",
    fields: [heading("introHeading"), markdown("introduction", "Introduction", LIMIT.introduction)],
  },
  {
    label: "Trip overview and key specifications",
    fields: [
      heading("overviewHeading"),
      choice("difficulty", "Difficulty", optionsOf(DIFFICULTIES), { isRequired: true }),
      number("grade", "Grade", 1, 5, { isRequired: true, hint: "Easy is 1 or 2, Moderate 3, Challenging 4, Strenuous 5." }),
      number("days", "Duration (days)", 1, 60, { hint: "Needed only without itinerary days (otherwise counted from them)." }),
      number("maxAltitudeM", "Max. altitude (m)", 500, 9000, { hint: "Needed only without itinerary days." }),
      number("distanceKm", "Total distance (km)", 1, 2000),
      choices("seasons", "Seasons", optionsOf(SEASON_OPTIONS)),
      choices("tags", "Tags", optionsOf(TAG_OPTIONS)),
      text("startFinish", "Start / finish", LIMIT.fact),
      text("dailyWalking", "Daily walking", LIMIT.fact),
      text("guideRatio", "Guide to trekker", LIMIT.fact),
      text("seasonLabel", "Best season", LIMIT.fact),
      text("accommodation", "Accommodation", LIMIT.fact),
      text("transport", "Transport", LIMIT.fact),
      text("activity", "Activity", LIMIT.activity),
      text("trekStart", "Trek starts at", LIMIT.place),
      text("trekEnd", "Trek ends at", LIMIT.place),
    ],
  },
  {
    label: "Highlights",
    fields: [text("highlightsHeading", "Section heading", LIMIT.highlightsHeading), list("highlights", "Highlights", "Highlight", pointFields(), MAX_HIGHLIGHTS)],
  },
  {
    label: "Is this trek for you?",
    fields: [
      heading("suitabilityHeading"),
      text("suitabilityIntro", "Text under the heading", LIMIT.suitabilityIntro),
      list("suitabilityPoints", "Points", "Point", pointFields(), MAX_SUITABILITY_POINTS),
    ],
  },
];
