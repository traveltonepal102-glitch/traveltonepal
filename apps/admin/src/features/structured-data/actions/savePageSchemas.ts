"use server";

import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import { revalidatePath } from "next/cache";

import type { EditorSaveState } from "@/components/editor/types";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { checkEditorLanguage } from "@/features/sites/lib/editorLanguage";
import type { FieldErrors } from "@/lib/forms/fieldErrors";
import { toFieldErrors } from "@/lib/forms/fieldErrors";
import { refreshSiteWebsite } from "@/lib/website/refreshWebsite";

import { STRUCTURED_DATA_PATH, pageSchemasPath } from "../constants";
import { toPageRef } from "../lib/pageRef";
import { pageSchemasSchema, readPageSchemasForm } from "../schemas/pageSchemasSchema";
import { savePageSchemas as savePageSchemasToDatabase } from "../services/structuredDataRepository";

const failure = (message: string, fieldErrors: FieldErrors = {}): EditorSaveState => ({ status: "error", message, fieldErrors });

const FAILURE_MESSAGES = {
  forbidden: "Only a Super admin can change structured data.",
  not_found: "This page no longer exists. Go back to Structured data and open it again.",
  language: "This website no longer offers this language. Open the page again from Structured data.",
  failed: "The structured data couldn't be saved. Nothing was lost on this page: try Save again in a moment.",
} as const;

/**
 * Saves one page's JSON-LD blocks in one language on the website `siteId` (each language has its own, 2026-12-12). The
 * website, the language and the page (kind, key) come from the browser (bound arguments), so they are checked here: the
 * save is refused when "Working on" changed since or the website doesn't offer the language, and the database refuses
 * another website's page. Only a Super admin may save (checked here and by Row Level Security).
 */
export const savePageSchemas = async (
  siteId: string,
  kind: string,
  key: string,
  language: SiteLanguage,
  _previous: EditorSaveState,
  formData: FormData,
): Promise<EditorSaveState> => {
  const admin = await requireAdmin();
  if (admin.role !== "super_admin") return failure(FAILURE_MESSAGES.forbidden);
  const page = toPageRef(kind, key);
  if (!page) return failure(FAILURE_MESSAGES.not_found);
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite) return wrongSite;
  if (!(await checkEditorLanguage(siteId, language))) return failure(FAILURE_MESSAGES.language);

  const parsed = pageSchemasSchema.safeParse(readPageSchemasForm(formData));
  if (!parsed.success) {
    const fieldErrors = toFieldErrors(parsed.error);
    const count = Object.keys(fieldErrors).length;
    return failure(`${count} schema field${count === 1 ? " needs" : "s need"} fixing before saving.`, fieldErrors);
  }

  const result = await savePageSchemasToDatabase(page, parsed.data.schemas, siteId, language);
  if (!result.ok) return failure(FAILURE_MESSAGES[result.reason]);

  refreshSiteWebsite(siteId, [WEBSITE_CACHE_TAGS.structuredData]);
  revalidatePath(STRUCTURED_DATA_PATH);
  revalidatePath(pageSchemasPath(page));
  return { status: "saved" };
};
