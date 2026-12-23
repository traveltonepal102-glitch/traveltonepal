import type { EntryValues } from "./entryFields";

/**
 * Checked JSON values as an editor's form sends them, so the editor's own schema checks them again before saving
 * (decided 2026-12-23): texts and numbers as text, switches as "true"/"on", formatted text as its JSON.
 */

/** A text or number field: "" when left out. */
export const formText = (value: unknown) => (value === undefined || value === null ? "" : String(value));

/** A text left out takes the value a new item starts with in the editor ("Is this trek for you?"…), else "". */
export const formTextOr = (values: EntryValues, key: string, empty: Record<string, unknown>) => {
  if (values[key] !== undefined) return formText(values[key]);
  return typeof empty[key] === "string" ? empty[key] : "";
};

/** A formatted text as the editor's hidden field holds it (JSON), "" when left out. */
export const formRichText = (value: unknown) => (value === undefined ? "" : JSON.stringify(value));

/** A list of objects, [] when left out. */
export const formItems = (value: unknown): EntryValues[] => (Array.isArray(value) ? (value as EntryValues[]) : []);

/** A list of choices or texts, [] when left out. */
export const formStrings = (value: unknown): string[] => (Array.isArray(value) ? value.map(formText) : []);

/** A yes/no as the editor's hidden field sends it. */
export const formYesNo = (value: unknown) => String(value === true);
