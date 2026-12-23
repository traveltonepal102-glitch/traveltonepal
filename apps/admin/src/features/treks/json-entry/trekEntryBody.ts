import { choice, choices, list, markdown, number, optionsOf, text, yesNo } from "@/features/json-entry/lib/entryFields";
import type { EntryGroup } from "@/features/json-entry/lib/entryFields";
import { MONTH_RATING_LABELS, MONTH_RATINGS } from "@/features/regions/constants";

import {
  FAQ_ICONS,
  KNOW_ICONS,
  MAX_DAYS,
  MAX_FAQ_QUESTIONS,
  MAX_FAQ_TOPICS,
  MAX_GROUP_PRICES,
  MAX_INCLUDED_ITEMS,
  MAX_PACKING_GROUPS,
  MAX_PACKING_ITEMS,
  MEALS,
  PACKING_ICONS,
  PRICE_LIMITS,
  TREK_LIMITS as LIMIT,
} from "../constants";
import { pointFields } from "./trekEntryTop";

/** "Trek guide" topics have no limit in the editor; the JSON keeps to a sensible number. */
const MAX_KNOW_TOPICS = 40;

const heading = (key: string) => text(key, "Section heading", LIMIT.heading);

const DAY_FIELDS = [
  text("title", "Day title · H3", LIMIT.dayTitle, { isRequired: true, hint: 'e.g. "Kande to Deurali".' }),
  text("subtitle", "Small line under the title", LIMIT.daySubtitle),
  text("place", "Sleep at", LIMIT.dayPlace, { hint: 'e.g. "Forest Camp".' }),
  number("sleepAltitudeM", "Sleep altitude (m)", 0, 9000, { isRequired: true }),
  number("topAltitudeM", "Highest point today (m)", 0, 9000, { hint: "Only when the day goes higher than where you sleep (a pass, a viewpoint)." }),
  text("highPlace", "Highest point name", LIMIT.dayPlace, { hint: "Only with the highest point today." }),
  text("duration", "Walking or drive time", LIMIT.dayDuration, { hint: 'e.g. "5–6 hrs"; leave out on arrival and departure days.' }),
  choices("meals", "Meals included", optionsOf(MEALS)),
  yesNo("isHighPoint", "Highlight day", { hint: "true for the day that reaches the trek's high point." }),
  markdown("description", "What happens on this day", LIMIT.dayDescription),
];

const MONTH_OPTIONS = MONTH_RATINGS.map((rating) => ({ value: rating, label: MONTH_RATING_LABELS[rating] }));

/** The trek editor's later sections, in its order: days, what's covered, prices, route, packing, guide, FAQ, Google. */
export const TREK_BODY_GROUPS: EntryGroup[] = [
  {
    label: "Day-by-day itinerary",
    fields: [
      heading("itineraryHeading"),
      text("routeLine", "Route line above the days", LIMIT.routeLine),
      markdown("itineraryIntro", "Text above the days", LIMIT.itineraryIntro),
      list("itinerary", "Days", "Day", DAY_FIELDS, MAX_DAYS),
    ],
  },
  {
    label: "What’s covered · What’s not included",
    fields: [
      heading("inclusionsHeading"),
      list("included", "What’s covered", "Covered item", pointFields(), MAX_INCLUDED_ITEMS),
      list("excluded", "What’s not included", "Not included item", pointFields(), MAX_INCLUDED_ITEMS),
      number("mealBudgetMin", "Daily food cost, from (per person)", 1, 1000, { hint: "Only with the highest amount." }),
      number("mealBudgetMax", "Daily food cost, up to (per person)", 1, 1000),
      list("mealTrailTips", "Food tips", "Food tip", pointFields(), MAX_INCLUDED_ITEMS),
      list("mealTeahouseNotes", "Teahouse notes", "Teahouse note", pointFields(), MAX_INCLUDED_ITEMS),
    ],
  },
  {
    label: "Group rates by team size",
    fields: [
      heading("pricingHeading"),
      text("pricingIntro", "Text under the heading", LIMIT.pricingIntro),
      list(
        "groupPrices",
        "Group rates",
        "Group size",
        [
          text("label", "Group size", PRICE_LIMITS.label, { isRequired: true, hint: 'e.g. "3–5 people".' }),
          text("shortLabel", "Short label", PRICE_LIMITS.shortLabel, { isRequired: true, hint: 'e.g. "3–5 Pax".' }),
          number("price", "Price per person", 1, 100000, { isRequired: true }),
          text("team", "Who comes with the group", PRICE_LIMITS.team, { hint: 'e.g. "Lead guide + porters".' }),
          yesNo("isDefault", "Most popular", { hint: "true for exactly one group size (it is the \"From\" price)." }),
        ],
        MAX_GROUP_PRICES,
      ),
      choices("monthRatings", "Best months (January to December)", MONTH_OPTIONS, { length: 12, isUnique: false }),
      markdown("monthsLine", "Line under the best months heading", LIMIT.headingLine),
    ],
  },
  {
    label: "Route and elevation profile",
    fields: [
      heading("routeMapHeading"),
      markdown("routeMapLine", "Line under the route map heading", LIMIT.headingLine),
      text("mapPlace", "Place the map centres on", LIMIT.mapPlace, { hint: 'e.g. "Mardi Himal Base Camp, Kaski, Nepal".' }),
      heading("elevationHeading"),
      text("elevationNote", "Note next to the chart", LIMIT.elevationNote),
    ],
  },
  {
    label: "Packing list",
    fields: [
      heading("packingHeading"),
      markdown("packingLine", "Line under the heading", LIMIT.headingLine),
      list(
        "packingGroups",
        "Packing cards",
        "Packing card",
        [
          text("title", "Card title", LIMIT.packingGroupTitle, { isRequired: true }),
          choice("icon", "Icon", optionsOf(PACKING_ICONS), { isRequired: true }),
          list("items", "Items", "Item", pointFields(), MAX_PACKING_ITEMS),
        ],
        MAX_PACKING_GROUPS,
      ),
    ],
  },
  {
    label: "Trek guide: season, facilities and safety",
    fields: [
      heading("knowHeading"),
      text("knowIntro", "Text under the heading", LIMIT.knowIntro),
      list(
        "knowTopics",
        "Topics",
        "Guide topic",
        [
          choice("icon", "Icon", optionsOf(KNOW_ICONS), { isRequired: true }),
          text("title", "Topic heading", LIMIT.heading, { isRequired: true }),
          markdown("body", "Text", LIMIT.knowText, { isRequired: true }),
          text("note", "Smaller note after the text", LIMIT.knowNote),
        ],
        MAX_KNOW_TOPICS,
      ),
    ],
  },
  {
    label: "Frequently asked questions",
    fields: [
      heading("faqHeading"),
      list(
        "faqs",
        "Questions by topic",
        "FAQ topic",
        [
          text("title", "Topic", LIMIT.faqTopicTitle, { isRequired: true }),
          choice("icon", "Icon", optionsOf(FAQ_ICONS), { isRequired: true }),
          list("items", "Questions", "Question", [text("question", "Question", LIMIT.faqQuestion, { isRequired: true }), markdown("answer", "Answer", LIMIT.faqAnswer, { isRequired: true })], MAX_FAQ_QUESTIONS),
        ],
        MAX_FAQ_TOPICS,
      ),
    ],
  },
  {
    label: "Guides and similar treks",
    fields: [
      text("guidesHeading", "Guides section heading", LIMIT.heading),
      text("guidesIntro", "Text under the guides heading", LIMIT.guidesIntro),
      text("similarHeading", "Similar treks heading", LIMIT.heading),
      text("similarIntro", "Text under the similar treks heading", LIMIT.similarIntro),
    ],
  },
  {
    label: "Google search result",
    fields: [
      text("seoTitle", "Google title", LIMIT.seoTitle, { hint: `About ${LIMIT.seoTitleRecommended} characters.` }),
      text("seoDescription", "Google description", LIMIT.seoDescription, { hint: `${LIMIT.seoDescriptionMin}–${LIMIT.seoDescriptionRecommended} characters.` }),
      text("seoKeyword", "Main keyword", LIMIT.seoKeyword),
    ],
  },
];
