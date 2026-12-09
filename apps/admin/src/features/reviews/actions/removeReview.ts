"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import type { RemoveState } from "@/components/editor/types";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";

import { REVIEWS_PATH, reviewsSavedPath } from "../constants";
import { refreshReviewWebsites } from "../lib/refreshReviewWebsites";
import { getReviewPlacement, removeReview as removeReviewFromDatabase } from "../services/reviewsRepository";

/**
 * Deletes a review from the shared list, so from every website showing it, then closes the panel (unticking a website
 * only takes it off that one). Super admins only: checked here for the message, and enforced by RLS. Both ids come
 * from the browser, so they are checked.
 */
export const removeReview = async (siteId: string, reviewId: string): Promise<RemoveState> => {
  const admin = await requireAdmin();
  if (admin.role !== "super_admin") return { error: "Only a Super admin can delete a review." };
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite?.status === "error") return { error: wrongSite.message };
  if (!z.uuid().safeParse(reviewId).success) return { error: "This review no longer exists." };

  try {
    const saved = await getReviewPlacement(reviewId);
    if (!saved || !(await removeReviewFromDatabase(reviewId))) return { error: "This review no longer exists, or your account can't delete it." };
    refreshReviewWebsites(saved.websites);
  } catch (error) {
    console.error(error);
    return { error: "The review couldn't be deleted. Try again in a moment." };
  }

  revalidatePath(REVIEWS_PATH);
  redirect(reviewsSavedPath("removed"));
};
