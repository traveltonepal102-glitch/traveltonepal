import { GUIDE_HELP_BOX_LIMITS as HELP } from "@ttn/config/guideHelpBox";

import { choice, list, optionsOf, sections, text } from "@/features/json-entry/lib/entryFields";
import type { EntryGroup } from "@/features/json-entry/lib/entryFields";
import { MONTH_RATING_LABELS, MONTH_RATINGS } from "@/features/regions/constants";
import { MAX_SLUG_LENGTH } from "@/utils/slugify";

import { ARTICLE_LIMITS as LIMIT, ARTICLE_TOPICS, FACT_ICONS, MAX_FACTS } from "../constants";
import { CROWDS, SECTION_LIMITS } from "../sectionKinds";
import { BLOG_SECTION_KINDS } from "./blogEntrySections";

/** The editor has no limit on sections; the JSON keeps to a sensible number. */
const MAX_SECTIONS = 80;

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] as const;

/** The blog editor's parts, in its order: the top, the article, the months, the help box, Google. */
export const BLOG_GROUPS: EntryGroup[] = [
  {
    label: "Top of the page",
    fields: [
      text("title", "Title · H1", LIMIT.title, { isRequired: true, hint: `About ${LIMIT.titleRecommended} characters.` }),
      text("slug", "Web address", MAX_SLUG_LENGTH, { isRequired: true, hint: 'Lowercase words joined by "-", e.g. "melamchi-nepal".' }),
      choice("topic", "Topic", optionsOf(ARTICLE_TOPICS), { isRequired: true }),
      text("intro", "Intro", LIMIT.intro, { hint: "The lines under the title." }),
      text("cardText", "Card text", LIMIT.cardText, { hint: "On the blog list's card." }),
      text("highlightTag", "Green highlight tag", LIMIT.highlightTag),
      text("updatedLine", "Line next to the read time", LIMIT.updatedLine, { hint: 'e.g. "Updated December 2026".' }),
      list(
        "facts",
        "Key facts",
        "Key fact",
        [
          choice("icon", "Icon", optionsOf(FACT_ICONS), { isRequired: true }),
          text("label", "Label", LIMIT.factLabel, { isRequired: true }),
          text("value", "Value", LIMIT.factValue, { isRequired: true }),
        ],
        MAX_FACTS,
      ),
    ],
  },
  {
    label: "Article",
    fields: [sections("sections", "Sections", BLOG_SECTION_KINDS, MAX_SECTIONS, { isRequired: true, hint: "In page order." })],
  },
  {
    label: "Month by month",
    fields: [
      list(
        "months",
        "Months",
        "Month",
        [
          choice(
            "rating",
            "Rating",
            MONTH_RATINGS.map((rating) => ({ value: rating, label: MONTH_RATING_LABELS[rating] })),
            { isRequired: true },
          ),
          text("onTheTrail", "On the trail", SECTION_LIMITS.monthNote),
          choice("crowds", "Crowds", optionsOf(CROWDS)),
        ],
        12,
        { length: 12, itemNames: MONTH_NAMES, hint: 'Only for a guide with a "months" section: January to December.' },
      ),
    ],
  },
  {
    label: "Help box beside the guide",
    fields: [
      text("helpHeading", "Heading", HELP.heading),
      text("helpText", "Text", HELP.text),
      text("helpMessage", "Message", HELP.message, { hint: "Starts the WhatsApp message and the email." }),
    ],
  },
  {
    label: "Google search result",
    fields: [
      text("seoTitle", "Google title", LIMIT.seoTitle, { hint: `About ${LIMIT.seoTitleRecommended} characters.` }),
      text("seoDescription", "Google description", LIMIT.seoDescription, { hint: `About ${LIMIT.seoDescriptionRecommended} characters.` }),
      text("seoKeyword", "Main keyword", LIMIT.seoKeyword),
    ],
  },
];
