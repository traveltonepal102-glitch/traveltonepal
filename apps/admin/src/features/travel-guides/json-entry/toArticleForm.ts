import type { EntryValues } from "@/features/json-entry/lib/entryFields";
import { formItems, formStrings, formText } from "@/features/json-entry/lib/formInput";

import { EMPTY_ARTICLE_VALUES } from "../constants";
import type { readArticleForm } from "../schemas/articleSchema";

/** The plain text fields the JSON shares with the editor's form, by the same name. */
const TEXT_KEYS = ["title", "slug", "topic", "intro", "cardText", "highlightTag", "updatedLine", "seoKeyword", "seoTitle", "seoDescription", "helpHeading", "helpText", "helpMessage"] as const;

/** What a section kind has in the editor that its JSON may leave out. */
const SECTION_DEFAULTS: Record<string, EntryValues> = {
  text: { tocLabel: "" },
  heading: { tocLabel: "" },
  check: { heading: "" },
  cost: { heading: "", totalLabel: "", total: "" },
  map: { title: "" },
};

/** A table as the editor keeps it: header and footer rows always as wide as the table, switched on when given. */
const toTable = ({ header, rows, footer, firstColumnIsHeading, ...section }: EntryValues): EntryValues => {
  const body = formItems(rows).map((row) => formStrings(row));
  const [headerCells, footerCells] = [formStrings(header), formStrings(footer)];
  const columns = headerCells.length || body[0]?.length || 0;
  const blank = Array.from({ length: columns }, () => "");
  return {
    heading: "",
    ...section,
    hasHeader: headerCells.length > 0,
    hasFooter: footerCells.length > 0,
    hasRowHeadings: firstColumnIsHeading === true,
    header: headerCells.length ? headerCells : blank,
    rows: body,
    footer: footerCells.length ? footerCells : blank,
  };
};

/** A checked JSON section as the editor's article body holds it (a new section: no id). Formatted text is already a document. */
const toSection = (section: EntryValues): EntryValues => ({
  id: null,
  ...(section.type === "table" ? toTable(section) : { ...SECTION_DEFAULTS[formText(section.type)], ...section }),
});

/**
 * A checked blog JSON as the travel guide editor's form sends it (readArticleForm), so articleSchema checks it exactly
 * as a save from the editor: a new draft without author, photo, trek, regions or related guides; a text left out as in
 * "Add travel guide".
 */
export const toArticleForm = (values: EntryValues): ReturnType<typeof readArticleForm> => ({
  ...(Object.fromEntries(TEXT_KEYS.map((key) => [key, values[key] === undefined ? EMPTY_ARTICLE_VALUES[key] : formText(values[key])])) as Record<(typeof TEXT_KEYS)[number], string>),
  coverPhotoId: "",
  coverAlt: "",
  photoTrekId: "",
  status: "draft",
  publishMode: "now",
  publishedOn: "",
  isBigUpdate: "",
  isFeatured: "",
  startHerePosition: "",
  authorId: "",
  checkerGuideId: "",
  mainTrekId: "",
  sharePhotoId: "",
  canonicalPath: "",
  hideFromGoogle: "",
  showSidebar: EMPTY_ARTICLE_VALUES.showSidebar ? "on" : "",
  sections: JSON.stringify(formItems(values.sections).map(toSection)),
  // Left out: the editor's empty months.
  months: values.months === undefined ? "" : JSON.stringify(formItems(values.months).map((month) => ({ rating: formText(month.rating), onTheTrail: formText(month.onTheTrail), crowds: formText(month.crowds) }))),
  facts: formItems(values.facts).map((fact) => ({ icon: formText(fact.icon), label: formText(fact.label), value: formText(fact.value) })),
  regionIds: [],
  relatedIds: [],
});
