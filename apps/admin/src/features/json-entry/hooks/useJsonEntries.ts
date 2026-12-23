"use client";

import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { useState } from "react";

import type { EntryType } from "../lib/entryFields";
import type { JsonEntryResults, JsonEntryTexts } from "../lib/readJsonEntries";
import { readJsonEntries } from "../lib/readJsonEntries";

/**
 * The JSON entry page's state: the JSON pasted for each website language (`languages`, the main one first), the
 * language whose box shows, and the results of the last Check. Any change clears the results: another language's
 * check depends on the main one's, so everything is checked again together.
 */
export const useJsonEntries = (type: EntryType, languages: readonly SiteLanguage[]) => {
  const [texts, setTexts] = useState<JsonEntryTexts>({});
  const [results, setResults] = useState<JsonEntryResults | null>(null);
  const [current, setCurrent] = useState<SiteLanguage>(languages[0]);

  const setText = (language: SiteLanguage, text: string) => {
    setTexts((previous) => ({ ...previous, [language]: text }));
    setResults(null);
  };

  const check = () => {
    const next = readJsonEntries(texts, type, languages);
    setResults(next);
    // Show the problems straight away, wherever they are.
    const withProblems = languages.find((language) => next[language]?.isOk === false);
    if (withProblems && next[current]?.isOk !== false) setCurrent(withProblems);
  };

  return { texts, results, current, setCurrent, setText, check };
};
