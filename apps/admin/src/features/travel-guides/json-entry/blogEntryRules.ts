import type { EntryIssue, EntryValues } from "@/features/json-entry/lib/entryFields";
import { slugRule } from "@/features/json-entry/lib/entryRules";
import { sameLength } from "@/features/json-entry/lib/languageMatch";

import { SECTION_KINDS } from "../sectionKinds";

type Section = { type: string; header?: string[]; rows?: unknown[]; footer?: string[]; totalLabel?: string; total?: string };

const sectionsOf = (values: EntryValues) => (values.sections as Section[] | undefined) ?? [];

/** A table's rows, header and footer have the same number of cells (as the editor builds them). */
const tableRule = (values: EntryValues): EntryIssue[] =>
  sectionsOf(values).flatMap((section, index) => {
    if (section.type !== "table") return [];
    const rows = (section.rows ?? []) as string[][];
    const columns = section.header?.length || rows[0]?.length || 0;
    const ragged = [...rows, ...(section.footer?.length ? [section.footer] : [])].some((row) => row.length !== columns);
    return ragged ? [{ path: ["sections", index, "rows"], message: `every row needs the same number of cells (${columns}, as the ${section.header?.length ? "header row" : "first row"})` }] : [];
  });

/** A cost table's total comes with its label. */
const costRule = (values: EntryValues): EntryIssue[] =>
  sectionsOf(values).flatMap((section, index) =>
    section.type === "cost" && Boolean(section.totalLabel) !== Boolean(section.total) ? [{ path: ["sections", index, section.total ? "totalLabel" : "total"], message: "give the total and its label together, or neither" }] : [],
  );

/** A "months" section shows the guide's months, so they are needed with it. */
const monthsRule = (values: EntryValues): EntryIssue[] =>
  sectionsOf(values).some((section) => section.type === "months") && !values.months ? [{ path: ["months"], message: 'are needed with a "months" section (January to December)' }] : [];

/** The blog editor's checks across fields, so a JSON that passes here also passes its Save. */
export const BLOG_RULES = [slugRule("slug"), tableRule, costRule, monthsRule];

const kindName = (type: string) => SECTION_KINDS.find((kind) => kind.type === type)?.name ?? type;

/**
 * Another language's blog JSON against the main one's: sections are shared by every language (save_article refuses
 * a translation that changes them), so the same kinds in the same order; months given in both or neither.
 */
export const matchMainBlog = (main: EntryValues, other: EntryValues, mainName: string): string[] => {
  const count = sameLength(main, other, "sections", "Sections", "section", mainName);
  if (count.length) return count;
  const [mainSections, otherSections] = [sectionsOf(main), sectionsOf(other)];
  const kinds = otherSections.flatMap((section, index) => {
    const expected = mainSections[index].type;
    if (section.type === expected) return [];
    return [`Sections › Section ${index + 1}: it is "${kindName(section.type)}" here but "${kindName(expected)}" in the ${mainName} JSON. Every language has the same sections, in the same order.`];
  });
  const months = Boolean(main.months) === Boolean(other.months) ? [] : [`Months: give them in both JSONs or in neither (the ${mainName} JSON ${main.months ? "has them" : "has none"}).`];
  return [...kinds, ...months];
};
