"use server";

import { WEBSITE_CACHE_TAG_VALUES } from "@ttn/config/websiteCache";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { EditorSaveState } from "@/components/editor/types";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";
import type { FieldErrors } from "@/lib/forms/fieldErrors";
import { toFieldErrors } from "@/lib/forms/fieldErrors";
import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";

import { photoRefreshTags } from "../lib/photoRefreshTags";
import { photoTextSchema, readPhotoTextForm } from "../schemas/photoTextSchema";
import { listPhotoUses } from "../services/photoLibraryRepository";
import { updatePhotoText } from "../services/photosRepository";

/** The tags of the places that use the photo; every tag when they can't be read (the text is saved: show it). */
const refreshTagsOf = async (siteId: string, photoId: string) => {
  try {
    return photoRefreshTags(await listPhotoUses(siteId, photoId));
  } catch (error) {
    console.error(error);
    return WEBSITE_CACHE_TAG_VALUES;
  }
};

const failure = (message: string, fieldErrors: FieldErrors = {}): EditorSaveState => ({ status: "error", message, fieldErrors });

/**
 * Saves the alt text, caption and place of a photo of the website "Working on" shows (Photos screen, "Choose a photo"
 * window). photoId comes from the browser (bound argument), so it is checked; access is enforced by RLS. The website
 * refreshes only what shows the photo (photoRefreshTags), everything when that can't be read.
 */
export const savePhotoText = async (photoId: string, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  await requireAdmin();
  if (!z.uuid().safeParse(photoId).success) return failure("This photo no longer exists.");
  const site = await getCurrentSite();
  if (!site) return failure("This photo no longer exists.");

  const parsed = photoTextSchema.safeParse(readPhotoTextForm(formData));
  if (!parsed.success) return failure("Some text is too long. Shorten the marked fields, then save again.", toFieldErrors(parsed.error));

  try {
    if (!(await updatePhotoText(photoId, site.id, parsed.data))) return failure("This photo isn't in this website's library any more, or your account can't change it.");
  } catch (error) {
    console.error(error);
    return failure("The text couldn't be saved. Nothing was lost in the form: try Save again in a moment.");
  }

  refreshSiteWebsite(site.id, () => refreshTagsOf(site.id, photoId));
  revalidatePath(ADMIN_SECTIONS.photos.href, "layout");
  return { status: "saved" };
};
