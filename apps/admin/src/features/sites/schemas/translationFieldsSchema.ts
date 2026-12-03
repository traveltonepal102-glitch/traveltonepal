import { z } from "zod";

import { readText, switchField } from "@/lib/forms/formFields";
import { MAX_SLUG_LENGTH, SLUG_PATTERN } from "@/utils/slugify";

/** An extra language's address and "Published" switch (TranslationFields), checked like the database does. */
export const translationFieldsSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .max(MAX_SLUG_LENGTH, `Use ${MAX_SLUG_LENGTH} characters or fewer.`)
      .refine((value) => value === "" || SLUG_PATTERN.test(value), "Use lowercase letters, numbers and dashes, like langtang-tal-trek."),
    isPublished: switchField,
  })
  .refine((values) => !values.isPublished || values.slug !== "", { path: ["slug"], message: "Add the web address before publishing." });

export type TranslationFieldsValues = z.infer<typeof translationFieldsSchema>;

/** The two fields as the schema expects them (an off switch sends nothing). */
export const readTranslationFields = (formData: FormData) => ({
  slug: readText(formData, "translationSlug"),
  isPublished: readText(formData, "translationPublished"),
});

/** The form's field names for an error on one of them. */
export const TRANSLATION_FIELD_NAMES = { slug: "translationSlug", isPublished: "translationPublished" } as const;
