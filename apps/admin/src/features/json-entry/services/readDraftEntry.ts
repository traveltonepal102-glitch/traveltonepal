import "server-only";

import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { checkCurrentSite } from "@/features/sites/lib/checkCurrentSite";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { languageCurrencyOf, languagesOf } from "@/features/sites/lib/siteLanguages";

import type { DraftSaveState } from "../lib/draftSave";
import { draftFailure, jsonFieldName } from "../lib/draftSave";
import type { EntryType, EntryValues } from "../lib/entryFields";
import type { JsonEntryTexts } from "../lib/readJsonEntries";
import { readJsonEntries } from "../lib/readJsonEntries";

/** Another language's checked JSON; `hasOwnCurrency` when its prices are typed in another currency than the main one's. */
export type DraftTranslation = { language: SiteLanguage; values: EntryValues; hasOwnCurrency: boolean };

type DraftEntry = { isOk: true; values: EntryValues; translations: DraftTranslation[] } | { isOk: false; state: DraftSaveState };

/**
 * The JSON pasted for each of the website's languages, read again on the server, never trusting the browser's
 * check: the website the page was opened for (`siteId`, bound by the page) must still be the one "Working on"
 * shows. The main language's JSON is the new item; another language's, when pasted, is its text in that language.
 */
export const readDraftEntry = async (siteId: string, formData: FormData, type: EntryType): Promise<DraftEntry> => {
  const fail = (message: string, problems?: string[]): DraftEntry => ({ isOk: false, state: draftFailure(message, problems) });
  const wrongSite = await checkCurrentSite(siteId);
  if (wrongSite?.status === "error") return fail(wrongSite.message);
  const site = await getCurrentSite();
  if (!site) return fail("“Working on” has no website. Reload the page and try again.");

  const languages = languagesOf(site);
  const texts: JsonEntryTexts = {};
  for (const language of languages) {
    const text = formData.get(jsonFieldName(language));
    if (typeof text === "string") texts[language] = text;
  }
  if (texts[site.language] === undefined) return fail("The JSON couldn't be read. Click Check again, then save.");

  const results = readJsonEntries(texts, type, languages);
  // With several languages, each problem says whose JSON it is in.
  const problems = languages.flatMap((language) => {
    const result = results[language];
    if (!result || result.isOk) return [];
    return languages.length > 1 ? result.problems.map((problem) => `${SITE_LANGUAGE_LABELS[language]} JSON: ${problem}`) : result.problems;
  });
  const main = results[site.language];
  if (problems.length || !main?.isOk) return fail("The JSON has problems: fix them, click Check again, then save.", problems);

  const translations = languages.slice(1).flatMap((language) => {
    const result = results[language];
    return result?.isOk ? [{ language, values: result.values, hasOwnCurrency: languageCurrencyOf(site, language) !== site.currency }] : [];
  });
  return { isOk: true, values: main.values, translations };
};
