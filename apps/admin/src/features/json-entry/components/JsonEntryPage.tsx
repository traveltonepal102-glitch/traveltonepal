"use client";

import { Icon } from "@ttn/ui/icon";
import type { IconName } from "@ttn/ui/icon";
import type { ReactNode } from "react";

import { Link } from "@/components/ui/Link";

import { useJsonEntries } from "../hooks/useJsonEntries";
import type { DraftSaveAction } from "../lib/draftSave";
import type { EntryType } from "../lib/entryFields";
import type { EntryLanguage } from "../lib/entryLanguages";
import { isReadyToSave } from "../lib/readJsonEntries";
import { ClaudeStep } from "./ClaudeStep";
import { JsonPasteStep } from "./JsonPasteStep";
import { JsonReviewStep } from "./JsonReviewStep";
import { SaveDraftStep } from "./SaveDraftStep";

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
 * as a new draft (decided 2026-12-23). The JSON follows the website's languages: one box per language (2026-12-23),
 * the main language's needed, another's saved as the same item's text in that language. The check runs in the
 * browser; the save sends only the JSON, checked again on the server.
 */
export const JsonEntryPage = ({ type, title, icon, back, siteName, languages, saveAction, saveFields }: JsonEntryPageProps) => {
  const codes = languages.map((each) => each.language);
  const { texts, results, current, setCurrent, setText, check } = useJsonEntries(type, codes);
  const currentLanguage = languages.find((each) => each.language === current) ?? languages[0];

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

      <JsonPasteStep type={type} languages={codes} current={current} onSelect={setCurrent} texts={texts} results={results} onChange={setText} onCheck={check} />

      {results && <JsonReviewStep type={type} language={currentLanguage} main={languages[0]} result={results[current]} isSeveral={languages.length > 1} />}

      {results && isReadyToSave(results) && (
        <SaveDraftStep action={saveAction} languages={codes.filter((language) => results[language])} texts={texts} noun={type.noun} fields={saveFields} />
      )}
    </div>
  );
};
