/**
 * The fields a JSON entry may hold (treks, blog posts…), described once: the check, the preview and the
 * instructions for Claude are all made from these lists, so they never disagree. Keys are the editor's own names.
 */

export type EntryOption = { value: string; label: string };

type FieldBase = {
  key: string;
  /** The editor's label, shown in the preview and in problems ("Day 4 › Day title"). */
  label: string;
  isRequired?: boolean;
  /** A short note for Claude, e.g. "e.g. 3–5 people". */
  hint?: string;
};

export type EntryField =
  | (FieldBase & { kind: "text"; max: number })
  | (FieldBase & { kind: "markdown"; max: number })
  | (FieldBase & { kind: "number"; min: number; max: number })
  | (FieldBase & { kind: "choice"; options: readonly EntryOption[] })
  | (FieldBase & { kind: "choices"; options: readonly EntryOption[]; max?: number; length?: number; isUnique: boolean })
  | (FieldBase & { kind: "yesNo" })
  | (FieldBase & { kind: "date" })
  | (FieldBase & { kind: "texts"; itemMax: number; max: number })
  | (FieldBase & { kind: "grid"; cellMax: number; maxRows: number; maxColumns: number })
  | (FieldBase & { kind: "list"; itemName: string; itemNames?: readonly string[]; fields: EntryField[]; max: number; length?: number })
  | (FieldBase & { kind: "sections"; sectionKinds: readonly EntrySectionKind[]; max: number });

/** One kind of blog section, e.g. "text" (Heading and text). */
export type EntrySectionKind = { type: string; name: string; fields: EntryField[]; isOncePerEntry?: boolean };

/** A group of fields as the editor shows them, e.g. "Top of the page". */
export type EntryGroup = { label: string; fields: EntryField[] };

export type EntryValues = Record<string, unknown>;

/** A problem a rule finds after every field passed its own check. */
export type EntryIssue = { path: readonly (string | number)[]; message: string };

export type EntryType = {
  /** e.g. "ttn-trek/1": names the format and its version. */
  format: string;
  /** e.g. "trek", "blog post". */
  noun: string;
  groups: EntryGroup[];
  /** Checks across fields (grade and difficulty, one "Most popular" price…), run once each field is right. */
  rules: ((values: EntryValues) => EntryIssue[])[];
  /** A real example, with "format" and "language". */
  sample: EntryValues;
  /** What every language of an item shares in the same order, for Claude and the page: e.g. "days and group prices". */
  sharedLists: string;
  /** Whether it has prices, which another language may have in its own currency. */
  hasPrices: boolean;
  /**
   * Another language's JSON against the main language's (`mainName`, e.g. "English"): what differs in the lists every
   * language shares (days, sections…), in plain words. Empty when it fits.
   */
  matchMain: (main: EntryValues, other: EntryValues, mainName: string) => string[];
};

type Options<Extra = object> = Partial<Pick<FieldBase, "isRequired" | "hint">> & Extra;

export const text = (key: string, label: string, max: number, options: Options = {}): EntryField => ({ kind: "text", key, label, max, ...options });

export const markdown = (key: string, label: string, max: number, options: Options = {}): EntryField => ({ kind: "markdown", key, label, max, ...options });

export const number = (key: string, label: string, min: number, max: number, options: Options = {}): EntryField => ({ kind: "number", key, label, min, max, ...options });

export const choice = (key: string, label: string, options: readonly EntryOption[], extra: Options = {}): EntryField => ({ kind: "choice", key, label, options, ...extra });

export const choices = (key: string, label: string, options: readonly EntryOption[], extra: Options<{ max?: number; length?: number; isUnique?: boolean }> = {}): EntryField => ({
  kind: "choices",
  key,
  label,
  options,
  isUnique: true,
  ...extra,
});

export const yesNo = (key: string, label: string, options: Options = {}): EntryField => ({ kind: "yesNo", key, label, ...options });

export const date = (key: string, label: string, options: Options = {}): EntryField => ({ kind: "date", key, label, ...options });

export const texts = (key: string, label: string, itemMax: number, max: number, options: Options = {}): EntryField => ({ kind: "texts", key, label, itemMax, max, ...options });

export const list = (key: string, label: string, itemName: string, fields: EntryField[], max: number, options: Options<{ length?: number; itemNames?: readonly string[] }> = {}): EntryField => ({
  kind: "list",
  key,
  label,
  itemName,
  fields,
  max,
  ...options,
});

export const grid = (key: string, label: string, cellMax: number, maxRows: number, maxColumns: number, options: Options = {}): EntryField => ({
  kind: "grid",
  key,
  label,
  cellMax,
  maxRows,
  maxColumns,
  ...options,
});

export const sections = (key: string, label: string, sectionKinds: readonly EntrySectionKind[], max: number, options: Options = {}): EntryField => ({
  kind: "sections",
  key,
  label,
  sectionKinds,
  max,
  ...options,
});

/** Options from value/label pairs the editors already have (difficulties, icons…). */
export const optionsOf = (items: readonly { value: string; label: string }[]): EntryOption[] => items.map(({ value, label }) => ({ value, label }));

/** Options whose label is the value itself. */
export const plainOptions = (values: readonly string[]): EntryOption[] => values.map((value) => ({ value, label: value }));

/** Every field of a type, groups flattened, in the editor's order. */
export const allFields = (type: Pick<EntryType, "groups">) => type.groups.flatMap((group) => group.fields);

/** The name of one item of a list: "Day 4", or "April" when the list names its items. */
export const itemNameOf = (field: Extract<EntryField, { kind: "list" }>, index: number) => field.itemNames?.[index] ?? `${field.itemName} ${index + 1}`;
