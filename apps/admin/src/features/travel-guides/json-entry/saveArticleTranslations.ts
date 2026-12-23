import "server-only";

import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { formText } from "@/features/json-entry/lib/formInput";
import type { DraftTranslation } from "@/features/json-entry/services/readDraftEntry";

import type { readArticleForm } from "../schemas/articleSchema";
import { articleSchema } from "../schemas/articleSchema";
import { getArticleSectionIds } from "../services/articleSectionIds";
import { saveArticle } from "../services/articlesRepository";
import { toArticleForm } from "./toArticleForm";
import { toArticleTranslationForm } from "./toArticleTranslationForm";

/** Saves one language's text; a web address taken in that language is left blank to add in the editor (the text still saves). */
const saveOne = async (articleId: string, siteId: string, form: ReturnType<typeof readArticleForm>, translation: DraftTranslation) => {
  const parsed = articleSchema.safeParse(form);
  if (!parsed.success) {
    console.error(`JSON entry: the ${translation.language} text of travel guide ${articleId} failed the editor's check`, parsed.error.issues);
    return false;
  }
  const save = (slug: string) => saveArticle(parsed.data, articleId, siteId, { language: translation.language, fields: { slug, isPublished: false } });
  const result = await save(formText(translation.values.slug));
  if (result.ok) return true;
  return result.reason === "translation_slug_taken" ? (await save("")).ok : false;
};

/**
 * The other languages' JSON of a blog post just added from the main language's form (`mainForm`), each saved as
 * that language's text of the guide, not published. Returns the languages that couldn't be saved.
 */
export const saveArticleTranslations = async (articleId: string, siteId: string, mainForm: ReturnType<typeof readArticleForm>, translations: DraftTranslation[]): Promise<SiteLanguage[]> => {
  if (!translations.length) return [];
  const sectionIds = await getArticleSectionIds(articleId).catch((error: unknown) => {
    console.error(error);
    return null;
  });
  if (!sectionIds) return translations.map((translation) => translation.language);
  const failed: SiteLanguage[] = [];
  // One after another: each save rewrites the guide's shared rows.
  for (const translation of translations) {
    const form = toArticleTranslationForm(mainForm, toArticleForm(translation.values), sectionIds);
    if (!(await saveOne(articleId, siteId, form, translation))) failed.push(translation.language);
  }
  return failed;
};
