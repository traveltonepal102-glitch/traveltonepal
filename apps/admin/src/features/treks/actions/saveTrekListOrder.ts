"use server";

import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import { revalidatePath } from "next/cache";

import type { EditorSaveState } from "@/components/editor/types";
import { pinnedIdsSchema } from "@/components/list-order/listOrder";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { readList } from "@/lib/forms/formFields";
import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";

import { TREKS_PATH } from "../constants";
import { saveTrekListOrder as saveToDatabase } from "../services/trekListOrderRepository";

const FAILURES = {
  not_found: "A trek in the list was deleted in the meantime. Reload the page and try again.",
  failed: "The order couldn't be saved. Try again in a moment.",
} as const;

const error = (message: string): EditorSaveState => ({ status: "error", message, fieldErrors: {} });

/**
 * "Order on the website" for treks: pins the treks sent as "itemId" fields first in the lists of the website
 * `siteId` (bound by the page), in that order; its other treks follow in the usual order.
 */
export const saveTrekListOrder = async (siteId: string, _previous: EditorSaveState, formData: FormData): Promise<EditorSaveState> => {
  await requireAdmin();
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;

  const parsed = pinnedIdsSchema.safeParse(readList(formData, "itemId"));
  if (!parsed.success) return error("The order isn't valid. Reload the page and try again.");

  const result = await saveToDatabase(siteId, parsed.data);
  if (result !== "saved") return error(FAILURES[result]);

  refreshSiteWebsite(siteId, [WEBSITE_CACHE_TAGS.trekCards]);
  revalidatePath(TREKS_PATH);
  return { status: "saved" };
};
