"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import type { DraftSaveState } from "@/features/json-entry/lib/draftSave";
import { draftFailure, editorCheckFailure } from "@/features/json-entry/lib/draftSave";
import { readDraftEntry } from "@/features/json-entry/services/readDraftEntry";

import { TRAVEL_GUIDES_PATH, articlePath } from "../constants";
import { BLOG_ENTRY } from "../json-entry/blogEntry";
import { toArticleForm } from "../json-entry/toArticleForm";
import { articleSchema } from "../schemas/articleSchema";
import { saveArticle } from "../services/articlesRepository";

/**
 * "Save as draft" on Enter a blog post from JSON (decided 2026-12-23): the JSON is checked again here, then by the
 * travel guide editor's own schema, and saved by save_article as a new draft of the website `siteId` (bound by the
 * page); then the editor opens for the photo, author and links to other items. A draft isn't on the website, so the
 * website isn't refreshed.
 */
export const saveArticleDraftFromJson = async (siteId: string, _previous: DraftSaveState, formData: FormData): Promise<DraftSaveState> => {
  await requireAdmin();
  const entry = await readDraftEntry(siteId, formData.get("json"), BLOG_ENTRY);
  if (!entry.isOk) return entry.state;

  const parsed = articleSchema.safeParse(toArticleForm(entry.values));
  if (!parsed.success) return editorCheckFailure(parsed.error);

  const result = await saveArticle(parsed.data, null, siteId);
  if (!result.ok) {
    if (result.reason === "slug_taken") {
      return draftFailure("That web address is already used.", [`Web address: another travel guide on this website already uses "${parsed.data.slug}". Change "slug" in the JSON.`]);
    }
    if (result.reason === "forbidden") return draftFailure("Your account can't add travel guides.");
    return draftFailure("The blog post couldn't be saved. Nothing was lost on this page: try again in a moment.");
  }

  revalidatePath(TRAVEL_GUIDES_PATH, "layout");
  redirect(`${articlePath(result.articleId)}?added=1`);
};
