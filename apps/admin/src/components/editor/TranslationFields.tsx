import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { FormSection } from "@/components/ui/FormSection";
import { Switch } from "@/components/ui/Switch";
import { TextField } from "@/components/ui/TextField";
import { MAX_SLUG_LENGTH } from "@/utils/slugify";

/** What an editor opened in an extra language shows above its fields (see TranslationFields). */
export type TranslationFieldValues = {
  language: SiteLanguage;
  /** The address the page has in this language; "" until one is typed. */
  slug: string;
  isPublished: boolean;
  /** Nothing saved in this language yet: the fields start from the main language's text. */
  isNew: boolean;
};

/** What an editor passes on to TranslationFields (everything but the form's errors). */
export type TranslationPanel = TranslationFieldValues & {
  /** The website's address with the language folder, e.g. "treklangtang.com/de/". Leave out for a page without its own address. */
  addressPrefix?: string;
  /** What is shared by every language, e.g. "Days, prices and photos". */
  sharedNote: string;
};

type TranslationFieldsProps = TranslationPanel & { errors: Record<string, string | undefined> };

/**
 * An editor opened in one of the website's extra languages (2026-11-29): the page's address in that language and its
 * "Published" switch (the form fields translationSlug and translationPublished). The text fields below are that
 * language's; what every language shares is named here and saved as it is.
 */
export const TranslationFields = ({ language, slug, isPublished, isNew, addressPrefix, sharedNote, errors }: TranslationFieldsProps) => {
  const label = SITE_LANGUAGE_LABELS[language];
  return (
    <FormSection
      title={`${label} version`}
      hint={
        isNew
          ? `Nothing is saved in ${label} yet: the fields below start from the main language's text. Translate them, then save.`
          : `The fields below are the ${label} text. ${sharedNote} are shared by every language and change in the main language.`
      }
    >
      {addressPrefix !== undefined && (
        <TextField
          name="translationSlug"
          label={`Web address in ${label}`}
          defaultValue={slug}
          maxLength={MAX_SLUG_LENGTH}
          hint={`The end of ${addressPrefix}…: lowercase letters, numbers and dashes, in this language's words (ä → ae, ß → ss). Needed before publishing.`}
          error={errors.translationSlug}
        />
      )}
      <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-solid border-border p-3 hover:border-line-strong">
        <span className="min-w-0 flex-1">
          <span className="block font-bold text-ink">Published in {label}</span>
          <span className="block text-xs text-muted-foreground">
            On: the page shows in {label} on the website. Off: a draft; the website links to the main language&apos;s page instead.
          </span>
        </span>
        <Switch name="translationPublished" label={`Published in ${label}`} defaultChecked={isPublished} />
      </label>
    </FormSection>
  );
};
