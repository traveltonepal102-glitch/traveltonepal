"use client";

import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { Icon } from "@ttn/ui/icon";

import { primaryButton, secondaryButton } from "@/components/ui/buttonStyles";
import { textareaClass } from "@/components/ui/formStyles";

import type { EntryType } from "../lib/entryFields";
import type { JsonEntryResults, JsonEntryTexts } from "../lib/readJsonEntries";
import { EntryLanguageTabs } from "./EntryLanguageTabs";
import { StepCard } from "./StepCard";

type JsonPasteStepProps = {
  type: EntryType;
  /** The website's languages, the main one first. */
  languages: readonly SiteLanguage[];
  current: SiteLanguage;
  onSelect: (language: SiteLanguage) => void;
  texts: JsonEntryTexts;
  results: JsonEntryResults | null;
  onChange: (language: SiteLanguage, text: string) => void;
  onCheck: () => void;
};

/**
 * Step 2: a box for the JSON. A website with one language has one box, in that language; one with several has a
 * box per language behind its tab, the main language's needed and the others optional, all checked together.
 */
export const JsonPasteStep = ({ type, languages, current, onSelect, texts, results, onChange, onCheck }: JsonPasteStepProps) => {
  const [main, isSeveral] = [SITE_LANGUAGE_LABELS[languages[0]], languages.length > 1];
  const name = SITE_LANGUAGE_LABELS[current];
  const text = texts[current] ?? "";
  const others = languages.slice(1).map((language) => SITE_LANGUAGE_LABELS[language]).join(" and ");

  return (
    <StepCard
      step={2}
      title="Paste the JSON"
      description={
        isSeveral
          ? `One JSON per language, each in its own tab. The ${main} JSON is needed; the ${others} JSON is optional and becomes the ${others} text of the same ${type.noun}. Paste Claude's whole answer (a code block around it is fine), then click Check.`
          : `This website is in ${main} only, so the JSON is written in ${main}. Paste Claude's whole answer (a code block around it is fine), then click Check.`
      }
    >
      {isSeveral && <EntryLanguageTabs languages={languages} current={current} onSelect={onSelect} texts={texts} results={results} />}
      <label className="flex flex-col gap-1.5">
        <span className={isSeveral ? "text-label text-ink" : "sr-only"}>{name} JSON from Claude</span>
        <textarea
          value={text}
          onChange={(event) => onChange(current, event.target.value)}
          rows={14}
          spellCheck={false}
          placeholder={`{ "format": "${type.format}", "language": "${current}", … }`}
          className={`${textareaClass} font-mono text-caption`}
        />
      </label>
      <div className="flex flex-wrap gap-2.5">
        <button type="button" onClick={onCheck} className={primaryButton}>
          <Icon name="task_alt" />
          {isSeveral ? "Check all languages" : "Check"}
        </button>
        {text && (
          <button type="button" onClick={() => onChange(current, "")} className={secondaryButton}>
            {isSeveral ? `Clear ${name}` : "Clear"}
          </button>
        )}
      </div>
    </StepCard>
  );
};
