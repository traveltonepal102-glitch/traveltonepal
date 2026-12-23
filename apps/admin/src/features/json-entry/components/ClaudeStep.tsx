"use client";

import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import { useState } from "react";

import { primaryButton, secondaryButton } from "@/components/ui/buttonStyles";
import { SegmentedControl } from "@/components/ui/SegmentedControl";

import type { EntryType } from "../lib/entryFields";
import type { EntryLanguage } from "../lib/entryLanguages";
import { claudeInstructions } from "../lib/claudeInstructions";
import { CopyTextButton } from "./CopyTextButton";
import { StepCard } from "./StepCard";

type ClaudeStepProps = { type: EntryType; siteName: string; languages: EntryLanguage[] };

/** Step 1: the instructions for Claude (in the language to write in) and the sample, each one click to copy. */
export const ClaudeStep = ({ type, siteName, languages }: ClaudeStepProps) => {
  const [language, setLanguage] = useState(languages[0].language);
  const main = languages[0];
  const currency = languages.find((each) => each.language === language)?.currency ?? main.currency;
  const [name, mainName] = [SITE_LANGUAGE_LABELS[language], SITE_LANGUAGE_LABELS[main.language]];

  return (
    <StepCard
      step={1}
      title="Get the JSON from Claude"
      description={
        <>
          Copy the instructions and paste them into Claude, then add your source text under them (a web page or a document). Claude answers with the
          JSON for this {type.noun}. The instructions list every field with its limits, and include a real {type.noun} as a sample.
        </>
      }
    >
      {languages.length > 1 && (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-label text-ink">Write it in</span>
          <SegmentedControl label="Language to write in" options={languages.map((each) => ({ value: each.language, label: SITE_LANGUAGE_LABELS[each.language] }))} value={language} onChange={setLanguage} />
        </div>
      )}
      {language !== main.language && (
        <p className="m-0 max-w-195 text-body-sm text-text">
          For the {name} JSON, give Claude these instructions with the {mainName} JSON (or a {name} source): it translates the words and keeps the same{" "}
          {type.sharedLists}, so the {name} text fits the same {type.noun}.
        </p>
      )}
      <div className="flex flex-wrap gap-2.5">
        <CopyTextButton label="Copy instructions for Claude" className={primaryButton} text={() => claudeInstructions(type, { siteName, language, currency, main })} />
        <CopyTextButton label="Copy sample JSON" icon="code_blocks" className={secondaryButton} text={() => JSON.stringify(type.sample, null, 2)} />
      </div>
    </StepCard>
  );
};
