import { z } from "zod";

import { isRichTextEmpty, richTextToPlainText } from "@/lib/richText/richText";

import type { EntryField, EntryOption, EntrySectionKind, EntryType } from "./entryFields";
import { allFields } from "./entryFields";
import { markdownToRichText } from "./markdownRichText";

const typeError = (kind: string) => ({ error: (issue: { input?: unknown }) => (issue.input === undefined ? "is required" : `must be ${kind}`) });

const countIssue = (length: number, max: number) => `use ${max} characters or fewer (it has ${length})`;

const textSchema = (max: number, isRequired = false) =>
  z
    .string(typeError("text in quotes"))
    .transform((value) => value.trim())
    .superRefine((value, context) => {
      if (isRequired && !value) context.addIssue({ code: "custom", message: "is required" });
      if (value.length > max) context.addIssue({ code: "custom", message: countIssue(value.length, max) });
    });

const markdownSchema = (max: number, isRequired = false) =>
  z.string(typeError("text in quotes")).transform((value, context) => {
    const { doc, problems } = markdownToRichText(value);
    for (const problem of problems) context.addIssue({ code: "custom", message: problem });
    const length = richTextToPlainText(doc).length;
    if (isRequired && isRichTextEmpty(doc)) context.addIssue({ code: "custom", message: "is required" });
    if (length > max) context.addIssue({ code: "custom", message: countIssue(length, max) });
    return doc;
  });

const quoted = (options: readonly EntryOption[]) => options.map((option) => `"${option.value}"`).join(", ");

const choiceSchema = (options: readonly EntryOption[]) =>
  z.string(typeError("text in quotes")).refine((value) => options.some((option) => option.value === value), `must be one of ${quoted(options)}`);

const listLength = <T extends z.ZodType>(item: T, { max, length, noun, isRequired = false }: { max: number; length?: number; noun: string; isRequired?: boolean }) =>
  z.array(item, typeError("a list [ … ]")).superRefine((items, context) => {
    if (isRequired && !items.length) context.addIssue({ code: "custom", message: "needs at least one item" });
    if (length !== undefined) {
      if (items.length !== length) context.addIssue({ code: "custom", message: `must have exactly ${length} ${noun} (it has ${items.length})` });
    } else if (items.length > max) context.addIssue({ code: "custom", message: `can have up to ${max} ${noun} (it has ${items.length})` });
  });

const objectSchema = (fields: readonly EntryField[]) => z.strictObject(Object.fromEntries(fields.map((field) => [field.key, fieldSchema(field)])), typeError("an object { … }"));

/** One section: its "type" picks the kind, whose fields are then checked (unknown keys fail, as everywhere). */
const sectionSchema = (kinds: readonly EntrySectionKind[]) => {
  const [first, ...others] = kinds.map((kind) =>
    z.strictObject({ type: z.literal(kind.type), ...Object.fromEntries(kind.fields.map((field) => [field.key, fieldSchema(field)])) }),
  );
  return z.discriminatedUnion("type", [first, ...others], { error: () => `must be one of ${kinds.map((kind) => `"${kind.type}"`).join(", ")}` });
};

const sectionsSchema = (field: Extract<EntryField, { kind: "sections" }>) =>
  listLength(sectionSchema(field.sectionKinds), { max: field.max, noun: "sections", isRequired: field.isRequired }).superRefine((items, context) => {
    for (const kind of field.sectionKinds.filter((each) => each.isOncePerEntry)) {
      const count = items.filter((item) => item.type === kind.type).length;
      if (count > 1) context.addIssue({ code: "custom", message: `can have only one "${kind.type}" section (${kind.name}); it has ${count}` });
    }
  });

/** The check of one field's JSON value (optional unless the field is required). */
const requiredFieldSchema = (field: EntryField): z.ZodType => {
  switch (field.kind) {
    case "text":
      return textSchema(field.max, field.isRequired);
    case "markdown":
      return markdownSchema(field.max, field.isRequired);
    case "number":
      return z
        .number(typeError("a number without quotes, e.g. 4500"))
        .int("must be a whole number")
        .refine((value) => value >= field.min && value <= field.max, `must be from ${field.min} to ${field.max}`);
    case "choice":
      return choiceSchema(field.options);
    case "choices":
      return listLength(choiceSchema(field.options), { max: field.max ?? field.options.length, length: field.length, noun: "choices" }).refine(
        (values) => !field.isUnique || new Set(values).size === values.length,
        "lists a choice twice",
      );
    case "yesNo":
      return z.boolean(typeError("true or false, without quotes"));
    case "date":
      return z.iso.date(typeError("a date like \"2026-12-23\""));
    case "texts":
      return listLength(textSchema(field.itemMax, true), { max: field.max, noun: "items", isRequired: field.isRequired });
    case "grid":
      return listLength(listLength(textSchema(field.cellMax), { max: field.maxColumns, noun: "cells" }), { max: field.maxRows, noun: "rows", isRequired: field.isRequired });
    case "list":
      return listLength(objectSchema(field.fields), { max: field.max, length: field.length, noun: `${field.itemName.toLowerCase()}s`, isRequired: field.isRequired });
    case "sections":
      return sectionsSchema(field);
  }
};

const fieldSchema = (field: EntryField): z.ZodType => (field.isRequired ? requiredFieldSchema(field) : requiredFieldSchema(field).optional());

/** The whole JSON of a type: its fields plus "format" and "language" (checked before, by readJsonEntry). Unknown keys fail. */
export const entrySchema = (type: Pick<EntryType, "groups">) =>
  objectSchema([
    { kind: "text", key: "format", label: "Format", max: 40, isRequired: true },
    { kind: "text", key: "language", label: "Language", max: 10, isRequired: true },
    ...allFields(type),
  ]);
