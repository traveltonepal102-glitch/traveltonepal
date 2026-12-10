"use server";

import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import { revalidatePath } from "next/cache";

import type { EditorSaveState } from "@/components/editor/types";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { websiteUrlOf } from "@/features/sites/lib/websiteUrl";
import { toFieldErrors } from "@/lib/forms/fieldErrors";
import type { FieldErrors } from "@/lib/forms/fieldErrors";
import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";

import { REDIRECTS_PATH } from "../constants";
import { readRedirectsForm, redirectsSchema } from "../schemas/redirectsSchema";
import { saveRedirects as saveRedirectsToDatabase } from "../services/redirectsRepository";

const failure = (message: string, fieldErrors: FieldErrors = {}): EditorSaveState => ({ status: "error", message, fieldErrors });

const FAILURE_MESSAGES = {
  forbidden: "Only a Super admin can change redirects.",
  duplicate: "An old address is in the list twice. Remove one of them, then save again.",
  not_found: "This website no longer exists. Reload the page and check “Working on”.",
  failed: "The redirects couldn't be saved. Nothing was lost on this page: try Save again in a moment.",
} as const;

/**
 * Saves the redirects of the website `siteId` (bound by the page): the whole list, as one transaction. The save is
 * refused when "Working on" changed since; only a Super admin may save (checked here and by Row Level Security). The
 * website is refreshed at once, so a new redirect works on the next visit.
 */
export const saveRedirects = async (siteId: string, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  const admin = await requireAdmin();
  if (admin.role !== "super_admin") return failure(FAILURE_MESSAGES.forbidden);
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;
  const site = await getCurrentSite();
  if (!site) return failure(FAILURE_MESSAGES.not_found);

  const parsed = redirectsSchema(websiteUrlOf(site)).safeParse(readRedirectsForm(formData));
  if (!parsed.success) {
    const fieldErrors = toFieldErrors(parsed.error);
    const count = Object.keys(fieldErrors).length;
    return failure(`${count} field${count === 1 ? " needs" : "s need"} fixing before saving.`, fieldErrors);
  }

  const result = await saveRedirectsToDatabase(siteId, parsed.data.redirects);
  if (!result.ok) return failure(FAILURE_MESSAGES[result.reason]);

  refreshSiteWebsite(siteId, [WEBSITE_CACHE_TAGS.redirects]);
  revalidatePath(REDIRECTS_PATH);
  return { status: "saved" };
};
