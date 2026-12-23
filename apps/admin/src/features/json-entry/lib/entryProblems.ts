import type { EntryField, EntryIssue } from "./entryFields";
import { itemNameOf } from "./entryFields";

type Path = readonly PropertyKey[];

/** The zod issue fields this file reads (unknown keys come with their names). */
export type CheckIssue = { path: Path; message: string; code?: string; keys?: string[] };

const FORMAT_FIELDS: EntryField[] = [
  { kind: "text", key: "format", label: "Format", max: 40 },
  { kind: "text", key: "language", label: "Language", max: 10 },
];

const at = (value: unknown, key: PropertyKey): unknown => (value !== null && typeof value === "object" ? (value as Record<PropertyKey, unknown>)[key] : undefined);

/**
 * A path in the JSON → the editor's words: ["itinerary", 3, "title"] → "Day 4 › Day title";
 * ["sections", 2, "body"] → "Section 3 (Heading and text) › Text". Parts it doesn't know stay as written.
 */
export const pathLabel = (fields: readonly EntryField[], path: Path, value: unknown): string[] => {
  if (!path.length) return [];
  const [key, ...rest] = path;
  const field = fields.find((each) => each.key === key);
  if (!field) return [`"${String(key)}"`, ...rest.map(String)];
  const fieldValue = at(value, key);
  if (!rest.length) return [field.label];
  const [index, ...inner] = rest;
  if (typeof index !== "number") return [field.label, String(index)];
  const item = at(fieldValue, index);

  if (field.kind === "list") return [itemNameOf(field, index), ...pathLabel(field.fields, inner, item)];
  if (field.kind === "sections") {
    const kind = field.sectionKinds.find((each) => each.type === at(item, "type"));
    const name = `Section ${index + 1}${kind ? ` (${kind.name})` : ""}`;
    return [name, ...pathLabel([{ kind: "text", key: "type", label: "Type", max: 20 }, ...(kind?.fields ?? [])], inner, item)];
  }
  if (field.kind === "grid") return [field.label, `row ${index + 1}`, ...(typeof inner[0] === "number" ? [`cell ${inner[0] + 1}`] : [])];
  return [field.label, `${field.kind === "texts" ? "item" : "choice"} ${index + 1}`];
};

/** Edits between two words (for "did you mean…"). */
const distance = (a: string, b: string) => {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const current = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1].toLowerCase() === b[j - 1].toLowerCase() ? 0 : 1));
      previous = current;
    }
  }
  return row[b.length];
};

/** The fields allowed where an unknown key was found. */
const fieldsAt = (fields: readonly EntryField[], path: Path, value: unknown): readonly EntryField[] => {
  if (!path.length) return fields;
  const [key, index, ...rest] = path;
  const field = fields.find((each) => each.key === key);
  const item = at(at(value, key), index as PropertyKey);
  if (field?.kind === "list") return fieldsAt(field.fields, rest, item);
  if (field?.kind === "sections") return fieldsAt(field.sectionKinds.find((kind) => kind.type === at(item, "type"))?.fields ?? [], rest, item);
  return [];
};

const unknownKey = (key: string, allowed: readonly EntryField[]) => {
  const closest = allowed.map((field) => field.key).sort((a, b) => distance(key, a) - distance(key, b))[0];
  const hint = closest && distance(key, closest) <= Math.max(2, Math.floor(key.length / 3)) ? `: did you mean "${closest}"?` : ": remove it, or check its name";
  return `unknown field "${key}"${hint}`;
};

const sentence = (where: string[], message: string) => {
  const text = where.length ? `${where.join(" › ")}: ${message}` : message;
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}${/[.?!]$/.test(text) ? "" : "."}`;
};

/** zod issues and rule issues → one plain sentence each, in the order of the JSON. */
export const entryProblems = (fields: readonly EntryField[], issues: readonly (CheckIssue | EntryIssue)[], value: unknown): string[] => {
  const known = [...FORMAT_FIELDS, ...fields];
  return issues.flatMap((issue) => {
    const where = pathLabel(known, issue.path, value);
    if ("code" in issue && issue.code === "unrecognized_keys" && issue.keys) {
      const allowed = fieldsAt(known, issue.path, value);
      return issue.keys.map((key) => sentence(where, unknownKey(key, allowed)));
    }
    return [sentence(where, issue.message)];
  });
};
