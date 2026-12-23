import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { z } from "zod";

/**
 * "Save as draft" from JSON: nothing yet, or why it wasn't saved (the JSON's problems listed when there are any).
 * `savedHref`: the item was saved, but not all of it (another language's text): its editor, and no second save.
 */
export type DraftSaveState = { status: "idle" } | { status: "error"; message: string; problems: string[]; savedHref?: string };

/** The Server Action behind "Save as draft", bound to the website by its page. On success it opens the editor. */
export type DraftSaveAction = (previous: DraftSaveState, formData: FormData) => Promise<DraftSaveState>;

export const IDLE_DRAFT_SAVE: DraftSaveState = { status: "idle" };

/** The form field that sends one language's JSON. */
export const jsonFieldName = (language: SiteLanguage) => `json-${language}`;

export const draftFailure = (message: string, problems: string[] = [], savedHref?: string): DraftSaveState => ({ status: "error", message, problems, ...(savedHref && { savedHref }) });

/**
 * The editor's own check refused what the JSON check passed (the two lists drifted apart, which the tests guard
 * against): its messages with the editor's field names, so it can still be fixed.
 */
export const editorCheckFailure = (error: z.ZodError) =>
  draftFailure(
    "The editor's check refused part of this JSON.",
    error.issues.map((issue) => `${issue.path.join(" › ") || "JSON"}: ${issue.message}`),
  );

/** The new item was saved in the main language, but another language's text wasn't: open it rather than save again. */
export const translationsNotSaved = (noun: string, languageNames: string[], savedHref: string) =>
  draftFailure(
    `The ${noun} was saved as a draft, but its ${languageNames.join(" and ")} text couldn't be saved. Open it and add that text in its ${languageNames.join(" and ")} tab (don't save this page again: it would add the ${noun} twice).`,
    [],
    savedHref,
  );
