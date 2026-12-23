import { choice, grid, list, markdown, text, texts, yesNo } from "@/features/json-entry/lib/entryFields";
import type { EntrySectionKind } from "@/features/json-entry/lib/entryFields";

import { MAX_CHECK_ITEMS, MAX_COST_ROWS, MAX_FAQ_ITEMS, SECTION_KINDS, SECTION_LIMITS as LIMIT, TABLE_SIZE } from "../sectionKinds";

/** The editor's name of a section kind ("Heading and text"), so the preview and problems use its words. */
const nameOf = (type: string) => SECTION_KINDS.find((kind) => kind.type === type)?.name ?? type;

const kind = (type: string, fields: EntrySectionKind["fields"], isOncePerEntry = false): EntrySectionKind => ({ type, name: nameOf(type), fields, isOncePerEntry });

const tocLabel = () => text("tocLabel", "Short name in “In this guide”", LIMIT.tocLabel);

/**
 * The blog sections a JSON may hold: the kinds that need no photo, video, file, trek or guide picked from a list
 * (those are added in the editor). Fields and limits are the editor's (sectionsSchema.ts).
 */
export const BLOG_SECTION_KINDS: EntrySectionKind[] = [
  kind("text", [text("heading", "Heading · H2", LIMIT.heading, { isRequired: true }), tocLabel(), markdown("body", "Text", LIMIT.text, { isRequired: true })]),
  kind("paragraph", [markdown("body", "Text", LIMIT.text, { isRequired: true })]),
  kind("heading", [
    choice("level", "Heading level", [{ value: "h2", label: "H2, listed in “In this guide”" }, { value: "h3", label: "H3" }], { isRequired: true }),
    text("heading", "Heading", LIMIT.heading, { isRequired: true }),
    tocLabel(),
  ]),
  kind("quick", [markdown("body", "Quick answer", LIMIT.quickAnswer, { isRequired: true, hint: "2–3 sentences." })], true),
  kind("callout", [
    choice("tone", "Note or warning", [{ value: "note", label: "Note" }, { value: "warning", label: "Warning" }], { isRequired: true }),
    markdown("body", "Text", LIMIT.calloutText, { isRequired: true }),
  ]),
  kind("check", [text("heading", "Heading", LIMIT.heading), texts("items", "Checklist items", LIMIT.checkItem, MAX_CHECK_ITEMS, { isRequired: true })]),
  kind("table", [
    text("heading", "Heading", LIMIT.heading),
    texts("header", "Header row", LIMIT.tableCell, TABLE_SIZE.maxColumns, { hint: "Leave out for a table without a header row." }),
    grid("rows", "Rows", LIMIT.tableCell, TABLE_SIZE.maxRows, TABLE_SIZE.maxColumns, { isRequired: true }),
    texts("footer", "Footer row", LIMIT.tableCell, TABLE_SIZE.maxColumns),
    yesNo("firstColumnIsHeading", "First column as row headings"),
  ]),
  kind("months", [
    text("heading", "Heading", LIMIT.heading, { isRequired: true }),
    choice("view", "Show as", [{ value: "strip", label: "Colour strip" }, { value: "table", label: "Table with notes" }], { isRequired: true, hint: 'Shows the guide\'s "months".' }),
  ]),
  kind("cta", [
    text("heading", "Heading", LIMIT.ctaHeading, { isRequired: true }),
    text("buttonText", "Button text", LIMIT.ctaButton, { isRequired: true }),
    text("message", "Message that opens in WhatsApp", LIMIT.ctaMessage, { isRequired: true }),
  ]),
  kind("quote", [text("text", "One sentence", LIMIT.quote, { isRequired: true })]),
  kind("cost", [
    text("heading", "Heading", LIMIT.heading),
    list("rows", "Costs", "Cost", [text("item", "Item", LIMIT.costItem, { isRequired: true }), text("price", "Price", LIMIT.costPrice, { isRequired: true, hint: 'As written, e.g. "USD 30" or "NPR 3,000".' })], MAX_COST_ROWS, {
      isRequired: true,
    }),
    text("totalLabel", "Total line", LIMIT.costTotalLabel, { hint: "Only with the total." }),
    text("total", "Total", LIMIT.costPrice),
  ]),
  kind("map", [text("title", "Title", LIMIT.mapTitle), text("place", "Place the map shows", LIMIT.mapPlace, { isRequired: true, hint: 'e.g. "Melamchi Bazaar, Sindhupalchowk, Nepal".' })]),
  kind(
    "faq",
    [
      list(
        "items",
        "Questions",
        "Question",
        [text("question", "Question", LIMIT.question, { isRequired: true }), markdown("answer", "Answer", LIMIT.answer, { isRequired: true })],
        MAX_FAQ_ITEMS,
        { isRequired: true },
      ),
    ],
    true,
  ),
];
