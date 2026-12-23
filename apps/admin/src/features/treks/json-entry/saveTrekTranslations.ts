import "server-only";

import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { DraftTranslation } from "@/features/json-entry/services/readDraftEntry";
import { formText } from "@/features/json-entry/lib/formInput";

import type { readTrekForm } from "../schemas/trekSchema";
import { trekSchema } from "../schemas/trekSchema";
import { saveTrek } from "../services/treksRepository";
import { getTrekListIds } from "../services/trekListIds";
import { toTrekForm } from "./toTrekForm";
import type { TrekDraftContext } from "./toTrekForm";
import { toTrekTranslationForm } from "./toTrekTranslationForm";

/** Saves one language's text; a web address taken in that language is left blank to add in the editor (the text still saves). */
const saveOne = async (trekId: string, siteId: string, form: ReturnType<typeof readTrekForm>, translation: DraftTranslation) => {
  const parsed = trekSchema.safeParse(form);
  if (!parsed.success) {
    console.error(`JSON entry: the ${translation.language} text of trek ${trekId} failed the editor's check`, parsed.error.issues);
    return false;
  }
  const save = (slug: string) => saveTrek(parsed.data, trekId, siteId, { language: translation.language, fields: { slug, isPublished: false } });
  const result = await save(formText(translation.values.slug));
  if (result.ok) return true;
  return result.reason === "translation_slug_taken" ? (await save("")).ok : false;
};

/**
 * The other languages' JSON of a trek just added from the main language's form (`mainForm`), each saved as that
 * language's text of the trek, not published. Returns the languages that couldn't be saved.
 */
export const saveTrekTranslations = async (trekId: string, siteId: string, mainForm: ReturnType<typeof readTrekForm>, translations: DraftTranslation[], context: TrekDraftContext): Promise<SiteLanguage[]> => {
  if (!translations.length) return [];
  const ids = await getTrekListIds(trekId).catch((error: unknown) => {
    console.error(error);
    return null;
  });
  if (!ids) return translations.map((translation) => translation.language);
  const failed: SiteLanguage[] = [];
  // One after another: each save rewrites the trek's shared rows.
  for (const translation of translations) {
    const form = toTrekTranslationForm(mainForm, toTrekForm(translation.values, context), ids, translation.hasOwnCurrency);
    if (!(await saveOne(trekId, siteId, form, translation))) failed.push(translation.language);
  }
  return failed;
};
