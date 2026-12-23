import type { z } from "zod";

/** "Save as draft" from JSON: nothing yet, or why it wasn't saved (the JSON's problems listed when there are any). */
export type DraftSaveState = { status: "idle" } | { status: "error"; message: string; problems: string[] };

/** The Server Action behind "Save as draft", bound to the website by its page. On success it opens the editor. */
export type DraftSaveAction = (previous: DraftSaveState, formData: FormData) => Promise<DraftSaveState>;

export const IDLE_DRAFT_SAVE: DraftSaveState = { status: "idle" };

export const draftFailure = (message: string, problems: string[] = []): DraftSaveState => ({ status: "error", message, problems });

/**
 * The editor's own check refused what the JSON check passed (the two lists drifted apart, which the tests guard
 * against): its messages with the editor's field names, so it can still be fixed.
 */
export const editorCheckFailure = (error: z.ZodError) =>
  draftFailure(
    "The editor's check refused part of this JSON.",
    error.issues.map((issue) => `${issue.path.join(" › ") || "JSON"}: ${issue.message}`),
  );
