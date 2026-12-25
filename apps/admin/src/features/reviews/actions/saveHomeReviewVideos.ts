"use server";

import { MAIN_SITE_ID } from "@ttn/config/sites";
import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { EditorSaveState } from "@/components/editor/types";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { readList } from "@/lib/forms/formFields";
import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";

import { MAX_HOME_REVIEW_VIDEOS, REVIEWS_PATH } from "../constants";
import { saveHomeReviewVideos as saveToDatabase } from "../services/homeReviewVideosRepository";

const homeIdsSchema = z.array(z.uuid()).max(MAX_HOME_REVIEW_VIDEOS);

/**
 * Saves which video reviews Travel To Nepal's home page shows, in order (the ticked "homeVideoId" fields, top to
 * bottom), for the website `siteId` (bound by the page). Only the main website has that section.
 */
export const saveHomeReviewVideos = async (siteId: string, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  await requireAdmin();
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;
  if (siteId !== MAIN_SITE_ID) return { status: "error", message: "Only Travel To Nepal's home page has video reviews.", fieldErrors: {} };

  const parsed = homeIdsSchema.safeParse(readList(formData, "homeVideoId"));
  if (!parsed.success) return { status: "error", message: `Pick up to ${MAX_HOME_REVIEW_VIDEOS} videos for the home page.`, fieldErrors: {} };

  if (!(await saveToDatabase(siteId, parsed.data))) {
    return { status: "error", message: "The home page videos couldn't be saved. Try again in a moment.", fieldErrors: {} };
  }

  refreshSiteWebsite(siteId, [WEBSITE_CACHE_TAGS.trekCards]);
  revalidatePath(REVIEWS_PATH);
  return { status: "saved" };
};
