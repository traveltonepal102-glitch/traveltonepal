"use server";

import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import type { EditorSaveState } from "@/components/editor/types";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { checkEditorLanguage } from "@/features/sites/lib/editorLanguage";
import { isTranslationFailure, translationFailureState } from "@/features/sites/lib/translationSaveErrors";
import { readTranslationFields, TRANSLATION_FIELD_NAMES, translationFieldsSchema } from "@/features/sites/schemas/translationFieldsSchema";
import type { FieldErrors } from "@/lib/forms/fieldErrors";
import { toFieldErrors } from "@/lib/forms/fieldErrors";
import { removeUnusedTrekFile } from "@/lib/storage/trekFiles";
import { readPublicTrek } from "@/lib/website/publicPageRepository";
import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";
import { NOT_PUBLIC, trekSaveTags } from "@/lib/website/savedPageTags";

import { TREKS_PATH, trekPath } from "../constants";
import { readTrekForm, trekSchema } from "../schemas/trekSchema";
import { getTrekFilePaths, saveTrek as saveTrekToDatabase } from "../services/treksRepository";

const failure = (message: string, fieldErrors: FieldErrors = {}): EditorSaveState => ({ status: "error", message, fieldErrors });

const FAILURE_MESSAGES = {
  missing_link: "The region, a photo, a video or a trekking guide no longer exists on this website. Reload the page and try again.",
  not_found: "This trek no longer exists. Go back to Treks and open it again.",
  forbidden: "Your account can't make this change.",
  failed: "The trek couldn't be saved. Nothing was lost on this page: try Save again in a moment.",
} as const;

const fieldsFailure = (fieldErrors: FieldErrors) => {
  const count = Object.keys(fieldErrors).length;
  return failure(`${count} field${count === 1 ? " needs" : "s need"} fixing before saving.`, fieldErrors);
};

/**
 * Saves the trek editor in `language` (the one it was opened in). trekId null adds a trek to the website `siteId` and
 * opens it (always in the main language); otherwise updates it (a trek stays on its website). All three are bound by
 * the page; the save is refused when "Working on" changed since or the website doesn't offer the language, and access
 * is enforced by RLS. In an extra language the trek's address and "Published" switch in it are saved too.
 */
export const saveTrek = async (siteId: string, trekId: string | null, language: SiteLanguage, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  await requireAdmin();
  if (trekId !== null && !z.uuid().safeParse(trekId).success) return failure(FAILURE_MESSAGES.not_found);
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;
  const editorLanguage = await checkEditorLanguage(siteId, language);
  if (!editorLanguage || (trekId === null && editorLanguage.isExtra)) return failure(FAILURE_MESSAGES.failed);

  const parsed = trekSchema.safeParse(readTrekForm(formData));
  const translation = editorLanguage.isExtra ? translationFieldsSchema.safeParse(readTranslationFields(formData)) : null;
  if (!parsed.success || translation?.success === false) {
    const translationErrors = translation?.success === false ? toFieldErrors(translation.error) : {};
    return fieldsFailure({
      ...(parsed.success ? {} : toFieldErrors(parsed.error)),
      ...(translationErrors.slug && { [TRANSLATION_FIELD_NAMES.slug]: translationErrors.slug }),
    });
  }

  const [previousFiles, publicBefore] = trekId ? await Promise.all([getTrekFilePaths(trekId), readPublicTrek(siteId, trekId)]) : [[], NOT_PUBLIC];
  const result = await saveTrekToDatabase(parsed.data, trekId, siteId, translation?.success ? { language, fields: translation.data } : undefined);
  if (!result.ok) {
    if (result.reason === "slug_taken") {
      return failure("That web address is already used.", { slug: "Another trek on this website uses this web address. Pick another." });
    }
    if (isTranslationFailure(result.reason)) return translationFailureState(result.reason);
    return failure(FAILURE_MESSAGES[result.reason]);
  }

  // A replaced or removed printable map or GPS track is public, so it is deleted once the trek no longer points to it.
  const kept = [parsed.data.pdfMapPath, parsed.data.gpxTrackPath];
  await Promise.all(previousFiles.filter((path) => !kept.includes(path)).map(removeUnusedTrekFile));

  // Only the pages that show what changed (trekSaveTags), in every language: compared once the response is sent.
  refreshSiteWebsite(siteId, async () => trekSaveTags(publicBefore, await readPublicTrek(siteId, result.trekId)));
  revalidatePath(TREKS_PATH);
  revalidatePath(trekPath(result.trekId));
  if (trekId === null) redirect(`${trekPath(result.trekId)}?added=1`);

  return { status: "saved" };
};
