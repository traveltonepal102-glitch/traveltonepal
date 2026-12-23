import "server-only";

import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";

import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { languagesOf } from "@/features/sites/lib/siteLanguages";

import type { DraftSaveState } from "../lib/draftSave";
import { draftFailure } from "../lib/draftSave";
import type { EntryType, EntryValues } from "../lib/entryFields";
import { readJsonEntry } from "../lib/readJsonEntry";

type DraftEntry = { isOk: true; values: EntryValues } | { isOk: false; state: DraftSaveState };

/**
 * The pasted JSON read again on the server, never trusting the browser's check: the website the page was opened
 * for (`siteId`, bound by the page) must still be the one "Working on" shows, and a new item is written in the
 * website's main language (a translation is added to an item that exists, in its editor).
 */
export const readDraftEntry = async (siteId: string, json: FormDataEntryValue | null, type: EntryType): Promise<DraftEntry> => {
  const fail = (message: string, problems?: string[]): DraftEntry => ({ isOk: false, state: draftFailure(message, problems) });
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite?.status === "error") return fail(wrongSite.message);
  const site = await getCurrentSite();
  if (!site) return fail("“Working on” has no website. Reload the page and try again.");
  if (typeof json !== "string") return fail("The JSON couldn't be read. Click Check again, then save.");

  const entry = readJsonEntry(json, type, languagesOf(site));
  if (!entry.isOk) return fail("The JSON has problems: fix them, click Check again, then save.", entry.problems);
  if (entry.language !== site.language) {
    const [language, main] = [SITE_LANGUAGE_LABELS[entry.language], SITE_LANGUAGE_LABELS[site.language]];
    return fail(`This JSON is in ${language}. A new ${type.noun} is added in ${main}, the website's main language; its ${language} text is added in its editor.`);
  }
  return { isOk: true, values: entry.values };
};
