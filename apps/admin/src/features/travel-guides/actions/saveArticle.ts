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
import type { TranslationSaveFailure } from "@/features/sites/lib/translationSaveErrors";
import { readTranslationFields, TRANSLATION_FIELD_NAMES, translationFieldsSchema } from "@/features/sites/schemas/translationFieldsSchema";
import type { FieldErrors } from "@/lib/forms/fieldErrors";
import { toFieldErrors } from "@/lib/forms/fieldErrors";
import { readPublicGuide } from "@/lib/website/publicPageRepository";
import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";
import { guideSaveTags, NOT_PUBLIC } from "@/lib/website/savedPageTags";

import { TRAVEL_GUIDES_PATH, articlePath } from "../constants";
import { articleSchema, readArticleForm } from "../schemas/articleSchema";
import type { SaveArticleResult } from "../services/articlesRepository";
import { saveArticle as saveArticleToDatabase } from "../services/articlesRepository";
import { listGuideFilePaths, removeUnusedGuideFiles } from "../services/guideFilesRepository";

const failure = (message: string, fieldErrors: FieldErrors = {}): EditorSaveState => ({ status: "error", message, fieldErrors });

type FailureReason = Extract<SaveArticleResult, { ok: false }>["reason"];

/** What each failed save says, and on which field. */
const FAILURES: Record<Exclude<FailureReason, TranslationSaveFailure>, { message: string; field?: [string, string] }> = {
  slug_taken: { message: "That web address is already used.", field: ["slug", "Another travel guide on this website uses this web address. Pick another."] },
  author_language: {
    message: "That author doesn't write in the website's main language.",
    field: ["authorId", "Pick an author who writes in the website's main language, or add it to their languages in Authors."],
  },
  checker_not_allowed: { message: "That guide can't check travel guides.", field: ["checkerGuideId", "Pick a guide who can check travel guides."] },
  guest_needs_checker: {
    message: "A guest writer's guide needs a local guide's check before it can be published.",
    field: ["checkerGuideId", "Pick the trekking guide who checked it."],
  },
  date_needed: { message: "Pick the date it goes live.", field: ["publishedOn", "Pick the date it goes live."] },
  section_guide_not_agreed: { message: "A guide in the article body hasn't agreed to be shown. Tick their consent in Trekking guides, or pick another guide." },
  missing_link: { message: "The photo, a video, a trek, a region or a person no longer exists. Reload the page and try again." },
  not_found: { message: "This travel guide no longer exists. Go back to Travel guides and open it again." },
  forbidden: { message: "Your account can't make this change." },
  failed: { message: "The travel guide couldn't be saved. Nothing was lost on this page: try Save again in a moment." },
};

/**
 * Saves the travel guide editor in `language` (the one it was opened in). articleId null adds a guide to the website
 * `siteId` and opens it (always in the main language); otherwise updates it (a guide stays on its website). All three
 * are bound by the page; the save is refused when "Working on" changed since or the website doesn't offer the language,
 * and access is enforced by RLS. In an extra language the guide's address and "Published" switch in it are saved too.
 */
export const saveArticle = async (siteId: string, articleId: string | null, language: SiteLanguage, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  await requireAdmin();
  if (articleId !== null && !z.uuid().safeParse(articleId).success) return failure(FAILURES.not_found.message);
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;
  const editorLanguage = await checkEditorLanguage(siteId, language);
  if (!editorLanguage || (articleId === null && editorLanguage.isExtra)) return failure(FAILURES.failed.message);

  const parsed = articleSchema.safeParse(readArticleForm(formData));
  const translation = editorLanguage.isExtra ? translationFieldsSchema.safeParse(readTranslationFields(formData)) : null;
  if (!parsed.success || translation?.success === false) {
    const translationErrors = translation?.success === false ? toFieldErrors(translation.error) : {};
    const fieldErrors = {
      ...(parsed.success ? {} : toFieldErrors(parsed.error)),
      ...(translationErrors.slug && { [TRANSLATION_FIELD_NAMES.slug]: translationErrors.slug }),
    };
    const count = Object.keys(fieldErrors).length;
    return failure(`${count} field${count === 1 ? " needs" : "s need"} fixing before saving.`, fieldErrors);
  }

  const [previousFiles, publicBefore] = articleId ? await Promise.all([listGuideFilePaths(articleId), readPublicGuide(siteId, articleId)]) : [[], NOT_PUBLIC];
  const result = await saveArticleToDatabase(parsed.data, articleId, siteId, translation?.success ? { language, fields: translation.data } : undefined);
  if (!result.ok) {
    if (isTranslationFailure(result.reason)) return translationFailureState(result.reason);
    const { message, field } = FAILURES[result.reason];
    return failure(message, field ? { [field[0]]: field[1] } : {});
  }

  // A removed or replaced "File to download" file is public, so it is deleted once no guide uses it.
  const keptFiles = new Set(parsed.data.sections.flatMap((section) => (section.type === "file" ? [section.path] : [])));
  await removeUnusedGuideFiles(previousFiles.filter((path) => !keptFiles.has(path)));

  // Only the pages that show what changed (guideSaveTags), in every language: compared once the response is sent.
  refreshSiteWebsite(siteId, async () => guideSaveTags(publicBefore, await readPublicGuide(siteId, result.articleId)));
  revalidatePath(TRAVEL_GUIDES_PATH, "layout");
  if (articleId === null) redirect(`${articlePath(result.articleId)}?added=1`);
  return { status: "saved" };
};
