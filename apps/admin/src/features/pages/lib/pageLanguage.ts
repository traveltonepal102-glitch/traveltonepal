import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { checkEditorLanguage } from "@/features/sites/lib/editorLanguage";
import { readText, switchField } from "@/lib/forms/formFields";

import type { PageTranslation } from "../services/pagesRepository";

/**
 * The language a page editor saves in (bound by its page), checked against the website's languages: null when the
 * website doesn't offer it; `translation` set for an extra language, with its "Published" switch (TranslationFields).
 */
export const readPageLanguage = async (siteId: string, language: SiteLanguage, formData: FormData): Promise<{ translation?: PageTranslation } | null> => {
  const editorLanguage = await checkEditorLanguage(siteId, language);
  if (!editorLanguage) return null;
  if (!editorLanguage.isExtra) return {};
  return { translation: { language, isPublished: switchField.parse(readText(formData, "translationPublished")) } };
};
