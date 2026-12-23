import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { EntryType } from "./entryFields";
import type { JsonEntryResult } from "./readJsonEntry";
import { readJsonEntry } from "./readJsonEntry";

/** The JSON pasted for each of the website's languages. */
export type JsonEntryTexts = Partial<Record<SiteLanguage, string>>;

/** Each pasted language's result; a language left empty (never the main one) has none. */
export type JsonEntryResults = Partial<Record<SiteLanguage, JsonEntryResult>>;

/**
 * Every JSON of the page, one per website language (`languages`, the main one first): each read for its own
 * language, and another language's shared lists (days, sections…) checked against the main language's. The main
 * language's JSON is needed; another left empty is skipped. Runs in the browser and again on the server.
 */
export const readJsonEntries = (texts: JsonEntryTexts, type: EntryType, languages: readonly SiteLanguage[]): JsonEntryResults => {
  const [main, ...others] = languages;
  const mainResult = readJsonEntry(texts[main] ?? "", type, main);
  const results: JsonEntryResults = { [main]: mainResult };
  for (const language of others) {
    const text = texts[language] ?? "";
    if (!text.trim()) continue;
    const result = readJsonEntry(text, type, language);
    const problems = result.isOk && mainResult.isOk ? type.matchMain(mainResult.values, result.values, SITE_LANGUAGE_LABELS[main]) : [];
    results[language] = problems.length ? { isOk: false, problems } : result;
  }
  return results;
};

/** Ready to save: the main language's JSON and every other one pasted check out. */
export const isReadyToSave = (results: JsonEntryResults) => Object.values(results).every((result) => result.isOk);
