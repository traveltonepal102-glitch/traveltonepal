"use server";

import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import type { DraftSaveState } from "@/features/json-entry/lib/draftSave";
import { draftFailure, editorCheckFailure, translationsNotSaved } from "@/features/json-entry/lib/draftSave";
import { readDraftEntry } from "@/features/json-entry/services/readDraftEntry";

import { TREKS_PATH, trekPath } from "../constants";
import { saveTrekTranslations } from "../json-entry/saveTrekTranslations";
import { TREK_ENTRY } from "../json-entry/trekEntry";
import { toTrekForm } from "../json-entry/toTrekForm";
import { trekSchema } from "../schemas/trekSchema";
import { listRegionOptions, saveTrek } from "../services/treksRepository";

/**
 * "Save as draft" on Enter a trek from JSON (decided 2026-12-23): the JSON is checked again here, then by the trek
 * editor's own schema, and saved by save_trek as a new draft of the website `siteId` (bound by the page) in the
 * region picked beside the button; then the editor opens for photos and links to other items. On a website with
 * several languages, each other language's JSON pasted is then saved as the trek's text in that language, not
 * published. A draft isn't on the website, so the website isn't refreshed.
 */
export const saveTrekDraftFromJson = async (siteId: string, _previous: DraftSaveState, formData: FormData): Promise<DraftSaveState> => {
  await requireAdmin();
  const entry = await readDraftEntry(siteId, formData, TREK_ENTRY);
  if (!entry.isOk) return entry.state;

  const regionId = formData.get("regionId");
  const region = (await listRegionOptions()).find((option) => option.id === regionId);
  if (!region) return draftFailure("Pick the region this trek is in.");

  const context = { regionId: region.id, regionMonths: region.monthRatings };
  const form = toTrekForm(entry.values, context);
  const parsed = trekSchema.safeParse(form);
  if (!parsed.success) return editorCheckFailure(parsed.error);

  const result = await saveTrek(parsed.data, null, siteId);
  if (!result.ok) {
    if (result.reason === "slug_taken") {
      return draftFailure("That web address is already used.", [`Web address: another trek on this website already uses "${parsed.data.slug}". Change "slug" in the JSON.`]);
    }
    if (result.reason === "forbidden") return draftFailure("Your account can't add treks.");
    if (result.reason === "missing_link") return draftFailure("That region no longer exists. Reload the page and pick it again.");
    return draftFailure("The trek couldn't be saved. Nothing was lost on this page: try again in a moment.");
  }

  const failed = await saveTrekTranslations(result.trekId, siteId, form, entry.translations, context);
  revalidatePath(TREKS_PATH);
  if (failed.length) return translationsNotSaved("trek", failed.map((language) => SITE_LANGUAGE_LABELS[language]), trekPath(result.trekId));
  redirect(`${trekPath(result.trekId)}?added=1`);
};
