import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { EntryType, EntryValues } from "./entryFields";
import { allFields } from "./entryFields";
import { entryProblems } from "./entryProblems";
import { entrySchema } from "./entrySchema";

/**
 * A pasted entry larger than this is refused (a long trek is ~60 KB). One JSON per language is sent together: at up to
 * 3 bytes a character, one in every language still stays under the 1 MB a Server Action accepts, so JSON that passes
 * Check can always be sent to "Save as draft".
 */
export const MAX_ENTRY_LENGTH = 150_000;

export type JsonEntryResult = { isOk: true; values: EntryValues; language: SiteLanguage } | { isOk: false; problems: string[] };

const failure = (...problems: string[]): JsonEntryResult => ({ isOk: false, problems });

/** Claude often wraps JSON in ```json … ```: the fence is dropped. */
const withoutFence = (text: string) =>
  text
    .trim()
    .replace(/^```(?:json)?\s*\n/i, "")
    .replace(/\n?```$/, "")
    .trim();

/** "Unexpected token } in JSON at position 812" → "line 31, column 4" (newer engines say the line themselves). */
const whereInJson = (text: string, message: string) => {
  const position = /position (\d+)/.exec(message);
  if (!position) return "";
  const before = text.slice(0, Number(position[1])).split("\n");
  return ` (line ${before.length}, column ${before[before.length - 1].length + 1})`;
};

const parse = (text: string): { value: unknown } | { problem: string } => {
  try {
    return { value: JSON.parse(text) };
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    return { problem: `This isn't valid JSON${whereInJson(text, message)}: ${message || "it couldn't be read"}. Ask Claude for the JSON again, or fix the place it names (often a missing comma or quote).` };
  }
};

/**
 * The text pasted for one `language` → the checked values, or every problem in plain words. Runs in the browser
 * (and again on the server before saving): nothing is sent or saved. The JSON must say it is in that language.
 */
export const readJsonEntry = (text: string, type: EntryType, language: SiteLanguage): JsonEntryResult => {
  const json = withoutFence(text);
  if (!json) return failure("Paste the JSON first.");
  if (json.length > MAX_ENTRY_LENGTH) return failure(`This is too long to be one ${type.noun} (${json.length} characters; up to ${MAX_ENTRY_LENGTH}).`);

  const parsed = parse(json);
  if ("problem" in parsed) return failure(parsed.problem);
  const { value } = parsed;
  if (value === null || typeof value !== "object" || Array.isArray(value)) return failure(`The JSON must be one object, starting with { and ending with }.`);

  const { format, language: written } = value as { format?: unknown; language?: unknown };
  if (format !== type.format) return failure(`"format" must be "${type.format}" for a ${type.noun}${format === undefined ? "" : ` (it says ${JSON.stringify(format)})`}.`);
  if (written !== language) {
    const name = SITE_LANGUAGE_LABELS[language];
    return failure(`This is the ${name} JSON, so "language" must be "${language}"${written === undefined ? "" : ` (it says ${JSON.stringify(written)})`}. Paste each language's JSON in its own tab.`);
  }

  const fields = allFields(type);
  const checked = entrySchema(type).safeParse(value);
  if (!checked.success) return failure(...entryProblems(fields, checked.error.issues, value));

  const values = checked.data as EntryValues;
  const ruleIssues = type.rules.flatMap((rule) => rule(values));
  if (ruleIssues.length) return failure(...entryProblems(fields, ruleIssues, value));
  return { isOk: true, values, language };
};
