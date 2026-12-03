"use server";

import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import { revalidatePath } from "next/cache";

import type { EditorSaveState } from "@/components/editor/types";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { failedPageSave, invalidPageForm, pageSaveFailure } from "@/features/pages/actions/pageSaveResult";
import { readPageLanguage } from "@/features/pages/lib/pageLanguage";
import { saveSitePage } from "@/features/pages/services/pagesRepository";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";

import { REGION_HOME_PATH } from "../constants";
import { homePageSchema, readHomePageForm } from "../schemas/homePageSchema";
import { saveRegionHome as saveRegionHomeToDatabase } from "../services/regionHomeRepository";

const FAILURE_MESSAGES = {
  forbidden: "You can't change this page. Ask a Super admin.",
  missing: "The main trek or a photo no longer exists. Reload the page and pick it again.",
  failed: "The page couldn't be saved. Nothing was lost on this page: try Publish again in a moment.",
} as const;

/**
 * Saves a region website's Home (its main trek, the top of the page and the Google result) for the site it was
 * opened for. Any admin may; the database checks the website is a region website and the trek is one of its own.
 */
export const saveRegionHome = async (siteId: string, language: SiteLanguage, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  await requireAdmin();
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;
  const pageLanguage = await readPageLanguage(siteId, language, formData);
  if (!pageLanguage) return pageSaveFailure(FAILURE_MESSAGES.failed);

  const parsed = homePageSchema.safeParse(readHomePageForm(formData));
  if (!parsed.success) return invalidPageForm(parsed.error);

  const { homeTrekId, photoAlt, buttonLabel, secondLabel, ...top } = parsed.data;
  const page = { ...top, content: { photoAlt, buttonLabel, secondLabel } };
  // In an extra language only the words are saved: the main trek and the photos are the main language's.
  if (pageLanguage.translation) {
    const saved = await saveSitePage(siteId, "home", page, pageLanguage.translation);
    if (!saved.ok) return failedPageSave(saved);
    // The shared tag: it also refreshes which languages Home exists in (the /de page, hreflang, the language menu).
    refreshSiteWebsite(siteId, [WEBSITE_CACHE_TAGS.pages]);
    revalidatePath(REGION_HOME_PATH);
    return { status: "saved" };
  }

  const result = await saveRegionHomeToDatabase(siteId, page, homeTrekId);
  if (!result.ok) return pageSaveFailure(FAILURE_MESSAGES[result.reason]);

  // The main trek decides which trek shows at "/" and which address redirects there.
  refreshSiteWebsite(siteId, [WEBSITE_CACHE_TAGS.pages, WEBSITE_CACHE_TAGS.treks]);
  revalidatePath(REGION_HOME_PATH);
  return { status: "saved" };
};
