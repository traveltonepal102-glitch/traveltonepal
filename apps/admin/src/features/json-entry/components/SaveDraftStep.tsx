"use client";

import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { Icon } from "@ttn/ui/icon";
import type { ReactNode } from "react";
import { useActionState } from "react";

import { primaryButton } from "@/components/ui/buttonStyles";
import { FormAlert } from "@/components/ui/FormAlert";

import type { DraftSaveAction } from "../lib/draftSave";
import { IDLE_DRAFT_SAVE } from "../lib/draftSave";
import { EntryProblems } from "./EntryProblems";
import { StepCard } from "./StepCard";

type SaveDraftStepProps = {
  action: DraftSaveAction;
  /** The JSON that was checked (the server checks it again). */
  json: string;
  noun: string;
  language: SiteLanguage;
  mainLanguage: SiteLanguage;
  /** What the JSON can't hold and the save needs, e.g. the trek's region. */
  fields?: ReactNode;
};

/** Step 4: save the checked JSON as a new draft; the editor opens next. Only in the website's main language. */
export const SaveDraftStep = ({ action, json, noun, language, mainLanguage, fields }: SaveDraftStepProps) => {
  const [state, formAction, isPending] = useActionState(action, IDLE_DRAFT_SAVE);

  if (language !== mainLanguage) {
    const [inLanguage, main] = [SITE_LANGUAGE_LABELS[language], SITE_LANGUAGE_LABELS[mainLanguage]];
    return (
      <StepCard step={4} title="Save as a draft" description={`A new ${noun} is added in ${main}, the website's main language.`}>
        <FormAlert message={`This JSON is in ${inLanguage}, so it can't be saved as a new ${noun}.`} detail={`Save the ${main} JSON first; the ${inLanguage} text is then added in the ${noun}'s editor.`} />
      </StepCard>
    );
  }

  return (
    <StepCard
      step={4}
      title="Save as a draft"
      description={`Adds a new ${noun} as a draft: nothing shows on the website until it is published in the editor, which opens next to add photos and links to other items.`}
    >
      <form action={formAction} className="flex flex-col gap-3.5">
        <input type="hidden" name="json" value={json} />
        {fields}
        {state.status === "error" && (state.problems.length ? <EntryProblems problems={state.problems} /> : <FormAlert message={state.message} />)}
        <div>
          <button type="submit" disabled={isPending} className={primaryButton}>
            <Icon name="check" />
            {isPending ? "Saving…" : "Save as draft"}
          </button>
        </div>
      </form>
    </StepCard>
  );
};
