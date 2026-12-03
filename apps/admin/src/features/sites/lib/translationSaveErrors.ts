/** What a save in an extra language can be refused for (check_translation_address, save_trek, save_article). */
export type TranslationSaveFailure = "translation_slug_taken" | "translation_needs_address" | "lists_in_main_language";

/** The refusal behind a database error of a save in an extra language, or null for any other error. */
export const translationFailureOf = (error: { code: string; message: string }): TranslationSaveFailure | null => {
  if (error.code === "23505" && error.message.startsWith("Another page in this language")) return "translation_slug_taken";
  if (error.code === "23514" && error.message.startsWith("A published translation needs")) return "translation_needs_address";
  if (error.code === "22023" && error.message === "lists_in_main_language") return "lists_in_main_language";
  return null;
};

/** The message for each, and the field it belongs to (TranslationFields' translationSlug). */
export const TRANSLATION_FAILURES: Record<TranslationSaveFailure, { message: string; field?: string }> = {
  translation_slug_taken: {
    message: "This web address is taken in this language: another trek or blog has it, or it is one of the website's own pages (blog, kontakt…). Pick another.",
    field: "translationSlug",
  },
  translation_needs_address: { message: "Add the web address in this language before publishing.", field: "translationSlug" },
  lists_in_main_language: {
    message: "Days, prices and sections are shared by every language: add, remove or reorder them in the main language, then come back to translate them.",
  },
};

export const isTranslationFailure = (reason: string): reason is TranslationSaveFailure => Object.hasOwn(TRANSLATION_FAILURES, reason);

/** A refusal's message, set on its field too when it has one. */
export const translationFailureState = (reason: TranslationSaveFailure) => {
  const { message, field } = TRANSLATION_FAILURES[reason];
  return { status: "error" as const, message, fieldErrors: field ? { [field]: message } : {} };
};
