"use server";

import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import { revalidatePath } from "next/cache";

import type { EditorSaveState } from "@/components/editor/types";
import { pinnedIdsSchema } from "@/components/list-order/listOrder";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { readList } from "@/lib/forms/formFields";
import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";

import { TRAVEL_GUIDES_PATH } from "../constants";
import { saveGuideListOrder as saveToDatabase } from "../services/guideListOrderRepository";

const FAILURES = {
  not_found: "A travel guide in the list was deleted in the meantime. Reload the page and try again.",
  failed: "The order couldn't be saved. Try again in a moment.",
} as const;

const error = (message: string): EditorSaveState => ({ status: "error", message, fieldErrors: {} });

/**
 * "Order on the website" for travel guides: pins the guides sent as "itemId" fields first in the lists of the website
 * `siteId` (bound by the page), in that order; its other guides follow in the usual order.
 */
export const saveGuideListOrder = async (siteId: string, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  await requireAdmin();
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;

  const parsed = pinnedIdsSchema.safeParse(readList(formData, "itemId"));
  if (!parsed.success) return error("The order isn't valid. Reload the page and try again.");

  const result = await saveToDatabase(siteId, parsed.data);
  if (result !== "saved") return error(FAILURES[result]);

  refreshSiteWebsite(siteId, [WEBSITE_CACHE_TAGS.travelGuides]);
  revalidatePath(TRAVEL_GUIDES_PATH);
  return { status: "saved" };
};
