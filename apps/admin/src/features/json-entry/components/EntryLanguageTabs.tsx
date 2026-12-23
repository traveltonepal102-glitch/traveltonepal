"use client";

import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { cn } from "@ttn/ui/lib/utils";

import type { JsonEntryResults, JsonEntryTexts } from "../lib/readJsonEntries";

type EntryLanguageTabsProps = {
  languages: readonly SiteLanguage[];
  current: SiteLanguage;
  onSelect: (language: SiteLanguage) => void;
  texts: JsonEntryTexts;
  results: JsonEntryResults | null;
};

/** The note under a language's name: what it needs before Check, how it went after. */
const noteOf = (language: SiteLanguage, isMain: boolean, texts: JsonEntryTexts, results: JsonEntryResults | null) => {
  const result = results?.[language];
  if (result) return result.isOk ? { text: "Checks out" } : { text: `${result.problems.length} problem${result.problems.length === 1 ? "" : "s"}`, isAlert: true };
  const isPasted = Boolean(texts[language]?.trim());
  if (isPasted) return { text: "Pasted · not checked" };
  return isMain ? { text: "Main language · needed", isAlert: Boolean(results) } : { text: "Optional" };
};

/** One button per website language, each showing its JSON box, with the state of its JSON under its name. */
export const EntryLanguageTabs = ({ languages, current, onSelect, texts, results }: EntryLanguageTabsProps) => (
  <div role="group" aria-label="Language of the JSON" className="flex flex-wrap gap-2">
    {languages.map((language, index) => {
      const isCurrent = language === current;
      const note = noteOf(language, index === 0, texts, results);
      return (
        <button
          key={language}
          type="button"
          aria-pressed={isCurrent}
          onClick={() => onSelect(language)}
          className={cn(
            "flex cursor-pointer flex-col items-start rounded-md border border-solid px-3.5 py-2 text-left",
            isCurrent ? "border-brand bg-brand-tint text-ink" : "border-border bg-surface text-text hover:border-brand",
          )}
        >
          <span className="font-bold">{SITE_LANGUAGE_LABELS[language]} JSON</span>
          <span className={cn("text-xs", note.isAlert ? "font-bold text-danger" : "text-muted-foreground")}>{note.text}</span>
        </button>
      );
    })}
  </div>
);
