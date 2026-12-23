import type { EntryIssue, EntryValues } from "@/features/json-entry/lib/entryFields";
import { slugRule } from "@/features/json-entry/lib/entryRules";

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
