"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import type { EditorSaveState } from "@/components/editor/types";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { listSites } from "@/features/sites/services/sitesRepository";
import type { FieldErrors } from "@/lib/forms/fieldErrors";
import { toFieldErrors } from "@/lib/forms/fieldErrors";

import { REVIEWS_PATH, reviewsSavedPath } from "../constants";
import { refreshReviewWebsites } from "../lib/refreshReviewWebsites";
import { placementChanges } from "../lib/placementChanges";
import { readLoadedPlacements, readReviewForm, readReviewWebsites, reviewSchema } from "../schemas/reviewSchema";
import { getReviewPlacement, saveReview as saveReviewToDatabase } from "../services/reviewsRepository";

const failure = (message: string, fieldErrors: FieldErrors = {}): EditorSaveState => ({ status: "error", message, fieldErrors });

const fixFields = (fieldErrors: FieldErrors) => {
  const count = Object.keys(fieldErrors).length;
  return failure(`${count} field${count === 1 ? " needs" : "s need"} fixing before saving.`, fieldErrors);
};

const FAILURE_MESSAGES = {
  not_found: "This review no longer exists. Close the panel and open the review again.",
  missing_link: "A trek, photo or website no longer exists. Pick it again, or upload the photo again.",
  forbidden: "Your account can't make this change.",
  stale_form: "This form is out of date. Close the panel, open the review again and redo the change.",
  failed: "The review couldn't be saved. Nothing was lost in the form: try Save again in a moment.",
} as const;

/**
 * Saves the review panel (reviewId null adds a review on the website `siteId`), then closes it and the list says so.
 * Reviews are shared by every website (2026-12-09): the review's words and photos are saved only while working on the
 * website it was added on (its photos are that website's); where it shows is saved from any website, only for the
 * websites whose ticks changed in this form (another admin's change meanwhile stays). Both ids are
 * bound by the page; the save is refused when "Working on" changed since, and access is enforced by RLS.
 */
export const saveReview = async (siteId: string, reviewId: string | null, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  await requireAdmin();
  if (reviewId !== null && !z.uuid().safeParse(reviewId).success) return failure(FAILURE_MESSAGES.not_found);
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;

  const [sites, saved] = await Promise.all([listSites(), reviewId ? getReviewPlacement(reviewId) : null]);
  if (reviewId && !saved) return failure(FAILURE_MESSAGES.not_found);

  const siteIds = sites.map((site) => site.id);
  const websites = readReviewWebsites(formData, siteIds);
  if (!websites.ok) return fixFields(websites.fieldErrors);
  // Only what changed in this form is saved: a website another admin ticked meanwhile keeps it.
  // A new review shows nowhere yet, whatever the form started with ticked.
  const loaded = reviewId === null ? [] : readLoadedPlacements(formData);
  if (!loaded) return failure(FAILURE_MESSAGES.stale_form);
  const changes = placementChanges(loaded, websites.placements, siteIds);

  const editsText = !saved || saved.addedOn === siteId;
  let review = null;
  if (editsText) {
    const parsed = reviewSchema.safeParse(readReviewForm(formData));
    if (!parsed.success) return fixFields(toFieldErrors(parsed.error));
    if (!sites.some((site) => site.id === parsed.data.businessSiteId)) return fixFields({ businessSiteId: "Pick whose review it is from the list again." });
    review = parsed.data;
  }

  const result = await saveReviewToDatabase({ reviewId, siteId, review, changes });
  if (!result.ok) {
    if (result.reason === "duplicate_link") {
      return failure("This review is already in the list.", { url: "A review in the list has this link. Find it under “All reviews” and tick this website there." });
    }
    return failure(FAILURE_MESSAGES[result.reason]);
  }

  refreshReviewWebsites([...(saved?.websites ?? []), ...changes]);
  revalidatePath(REVIEWS_PATH);
  redirect(reviewsSavedPath(reviewId === null ? "added" : "changed"));
};
