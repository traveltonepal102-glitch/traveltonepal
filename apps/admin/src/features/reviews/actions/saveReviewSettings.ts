"use server";

import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import { revalidatePath } from "next/cache";

import type { EditorSaveState } from "@/components/editor/types";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { refreshWebsite } from "@/lib/website/refreshWebsite";

import { REVIEWS_PATH } from "../constants";
import { readReviewSettingsForm } from "../schemas/reviewSettingsSchema";
import { saveReviewSiteSettings } from "../services/reviewSettingsRepository";

/** Saves how the website `siteId` (bound by the page) shows its reviews: their look and its own Google business, for that website only. */
export const saveReviewSettings = async (siteId: string, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  await requireAdmin();
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;

  const parsed = readReviewSettingsForm(formData);
  if (!parsed.ok) return { status: "error", message: "Check the highlighted fields.", fieldErrors: parsed.fieldErrors };

  if (!(await saveReviewSiteSettings(siteId, parsed.settings))) {
    return { status: "error", message: "The settings couldn't be saved. Reload the page and try again.", fieldErrors: {} };
  }

  // Every website: the business name also labels this website's reviews where other websites show them.
  refreshWebsite([WEBSITE_CACHE_TAGS.reviews]);
  revalidatePath(REVIEWS_PATH);
  return { status: "saved" };
};
