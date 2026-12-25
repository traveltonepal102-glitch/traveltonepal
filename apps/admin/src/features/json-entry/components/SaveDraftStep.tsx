"use client";

import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { Icon } from "@ttn/ui/icon";
import type { ReactNode } from "react";
import { useActionState } from "react";

import { primaryButton } from "@/components/ui/buttonStyles";
import { FormAlert } from "@/components/ui/FormAlert";
import { Link } from "@/components/ui/Link";

import type { DraftSaveAction } from "../lib/draftSave";
import { IDLE_DRAFT_SAVE, jsonFieldName } from "../lib/draftSave";
import type { JsonEntryTexts } from "../lib/readJsonEntries";
import { EntryProblems } from "./EntryProblems";
import { StepCard } from "./StepCard";

type SaveDraftStepProps = {
  action: DraftSaveAction;
  /** The checked JSON of each language that has one, the main language first (the server checks them again). */
  languages: readonly SiteLanguage[];
  texts: JsonEntryTexts;
  noun: string;
  /** What the JSON can't hold and the save needs, e.g. the trek's region. */
  fields?: ReactNode;
};

const descriptionOf = (noun: string, [main, ...others]: readonly SiteLanguage[]) => {
  const withOthers = others.length ? `, with its ${others.map((language) => SITE_LANGUAGE_LABELS[language]).join(" and ")} text` : "";
  return `Adds a new ${noun} as a draft in ${SITE_LANGUAGE_LABELS[main]}${withOthers}: nothing shows on the website until it is published in the editor, which opens next to add photos and links to other items.`;
};

/** Step 4: save the checked JSON as a new draft (and its other languages' text); the editor opens next. */
export const SaveDraftStep = ({ action, languages, texts, noun, fields }: SaveDraftStepProps) => {
  const [state, formAction, isPending] = useActionState(action, IDLE_DRAFT_SAVE);
  const savedHref = state.status === "error" ? state.savedHref : undefined;

  return (
    <StepCard step={4} title="Save as a draft" description={descriptionOf(noun, languages)}>
      <form action={formAction} className="flex flex-col gap-3.5">
        {languages.map((language) => (
          <input key={language} type="hidden" name={jsonFieldName(language)} value={texts[language] ?? ""} />
        ))}
        {!savedHref && fields}
        {state.status === "error" && (state.problems.length ? <EntryProblems problems={state.problems} /> : <FormAlert message={state.message} />)}
        <div>
          {savedHref ? (
            <Link href={savedHref} className={primaryButton}>
              <Icon name="edit" />
              Open the saved {noun}
            </Link>
          ) : (
            <button type="submit" disabled={isPending} className={primaryButton}>
              <Icon name="check" />
              {isPending ? "Saving…" : "Save as draft"}
            </button>
          )}
        </div>
      </form>
    </StepCard>
  );
};
