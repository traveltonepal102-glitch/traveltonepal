import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import { Icon } from "@ttn/ui/icon";

import type { EntryType } from "../lib/entryFields";
import type { EntryLanguage } from "../lib/entryLanguages";
import type { JsonEntryResult } from "../lib/readJsonEntry";
import { EntryPreview } from "./EntryPreview";
import { EntryProblems } from "./EntryProblems";
import { StepCard } from "./StepCard";

type JsonReviewStepProps = {
  type: EntryType;
  /** The language whose JSON shows, and the website's main one. */
  language: EntryLanguage;
  main: EntryLanguage;
  /** Its result; none when another language's box was left empty. */
  result: JsonEntryResult | undefined;
  /** The website has several languages: the step names the one shown. */
  isSeveral: boolean;
};

const Note = ({ children }: { children: string }) => (
  <p className="m-0 flex gap-2 rounded-lg bg-muted px-3.5 py-3 text-body-sm text-text">
    <Icon name="info" size={20} className="flex-none text-muted-foreground" />
    {children}
  </p>
);

/** What another language's JSON adds: its words only; the rest comes from the main language's. */
const translationNote = (type: EntryType, language: EntryLanguage, main: EntryLanguage) => {
  const [name, mainName] = [SITE_LANGUAGE_LABELS[language.language], SITE_LANGUAGE_LABELS[main.language]];
  const prices = type.hasPrices && language.currency !== main.currency ? ` and its prices (in ${language.currency})` : "";
  return `This JSON becomes the ${name} text of the same ${type.noun}, saved as a draft: publish it in the editor's ${name} tab. Only its words${prices} are used. The ${type.sharedLists} (how many, in which order), the numbers and the choices come from the ${mainName} JSON, as every language shares them.`;
};

/** Step 3: the problems of the language shown, or its preview to read through. */
export const JsonReviewStep = ({ type, language, main, result, isSeveral }: JsonReviewStepProps) => {
  const name = SITE_LANGUAGE_LABELS[language.language];
  if (!result) {
    return (
      <StepCard step={3} title="Read it through" description={`No ${name} JSON was pasted.`}>
        <Note>{`The ${type.noun} is saved in ${SITE_LANGUAGE_LABELS[main.language]} only. Its ${name} text can be pasted here before saving, or typed later in the editor's ${name} tab.`}</Note>
      </StepCard>
    );
  }
  const isMain = language.language === main.language;
  return (
    <StepCard step={3} title={isSeveral ? `Read it through: ${name}` : "Read it through"} description={result.isOk ? "Check the words, numbers and lists against your source." : "The JSON can't be used yet."}>
      {result.isOk && !isMain && <Note>{translationNote(type, language, main)}</Note>}
      {result.isOk ? <EntryPreview type={type} values={result.values} languageName={name} /> : <EntryProblems problems={result.problems} />}
    </StepCard>
  );
};
