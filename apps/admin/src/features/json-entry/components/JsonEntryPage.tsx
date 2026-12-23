"use client";

import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import { Icon } from "@ttn/ui/icon";
import type { IconName } from "@ttn/ui/icon";
import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";

import { primaryButton, secondaryButton } from "@/components/ui/buttonStyles";
import { textareaClass } from "@/components/ui/formStyles";

import type { DraftSaveAction } from "../lib/draftSave";
import type { EntryType } from "../lib/entryFields";
import type { JsonEntryResult } from "../lib/readJsonEntry";
import { readJsonEntry } from "../lib/readJsonEntry";
import type { EntryLanguage } from "../lib/entryLanguages";
import { ClaudeStep } from "./ClaudeStep";
import { EntryPreview } from "./EntryPreview";
import { EntryProblems } from "./EntryProblems";
import { SaveDraftStep } from "./SaveDraftStep";
import { StepCard } from "./StepCard";

type JsonEntryPageProps = {
  type: EntryType;
  /** e.g. "Enter a trek from JSON". */
  title: string;
  icon: IconName;
  back: { href: string; label: string };
  siteName: string;
  /** The website's languages, the main one first, each with its currency. */
  languages: EntryLanguage[];
  /** "Save as draft", bound to the website by the page. */
  saveAction: DraftSaveAction;
  /** What the save needs besides the JSON (the trek's region). */
  saveFields?: ReactNode;
};

/**
 * Paste a trek or blog post written by Claude as JSON, check it and read it as the editor would show it, then save it
 * as a new draft (decided 2026-12-23). The check runs in the browser; the save sends only the JSON, checked again on the server.
 */
export const JsonEntryPage = ({ type, title, icon, back, siteName, languages, saveAction, saveFields }: JsonEntryPageProps) => {
  const [json, setJson] = useState("");
  const [result, setResult] = useState<JsonEntryResult | null>(null);
  const check = () => setResult(readJsonEntry(json, type, languages.map((each) => each.language)));

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start gap-3.5">
        <span className="inline-flex size-12 flex-none items-center justify-center rounded-lg bg-brand-tint text-brand">
          <Icon name={icon} size={26} />
        </span>
        <div className="min-w-60 flex-1">
          <Link href={back.href} className="inline-flex items-center gap-1 text-caption font-bold text-brand no-underline hover:underline">
            <Icon name="arrow_back" size={16} />
            {back.label}
          </Link>
          <h1 className="m-0 font-display text-[28px] leading-tight font-extrabold text-ink max-tablet:text-[22px]">{title}</h1>
          <p className="m-0 mt-1 max-w-195 text-muted-foreground">
            For {siteName}. Paste the JSON Claude gives you and check it: every field is shown as the editor names it, so you can read it through,
            then save it as a draft. Nothing is saved until you click Save as draft.
          </p>
        </div>
      </div>

      <ClaudeStep type={type} siteName={siteName} languages={languages} />

      <StepCard step={2} title="Paste the JSON" description="Paste Claude's whole answer (a code block around it is fine), then click Check.">
        <label className="flex flex-col gap-1.5">
          <span className="sr-only">JSON from Claude</span>
          <textarea
            value={json}
            onChange={(event) => {
              setJson(event.target.value);
              // A result shown for other JSON would mislead: check again.
              setResult(null);
            }}
            rows={14}
            spellCheck={false}
            placeholder={`{ "format": "${type.format}", "language": "${languages[0].language}", … }`}
            className={`${textareaClass} font-mono text-caption`}
          />
        </label>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={check} className={primaryButton}>
            <Icon name="task_alt" />
            Check
          </button>
          {json && (
            <button
              type="button"
              onClick={() => {
                setJson("");
                setResult(null);
              }}
              className={secondaryButton}
            >
              Clear
            </button>
          )}
        </div>
      </StepCard>

      {result && (
        <StepCard step={3} title="Read it through" description={result.isOk ? "Check the words, numbers and lists against your source." : "The JSON can't be used yet."}>
          {result.isOk ? <EntryPreview type={type} values={result.values} languageName={SITE_LANGUAGE_LABELS[result.language]} /> : <EntryProblems problems={result.problems} />}
        </StepCard>
      )}

      {result?.isOk && <SaveDraftStep action={saveAction} json={json} noun={type.noun} language={result.language} mainLanguage={languages[0].language} fields={saveFields} />}
    </div>
  );
};
