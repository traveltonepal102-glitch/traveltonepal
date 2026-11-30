"use client";

import { SITE_CURRENCY_LABELS, SITE_LANGUAGE_LABELS, SITE_LANGUAGES } from "@ttn/config/siteLanguage";
import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";
import { useState } from "react";

import { secondaryButton } from "@/components/ui/buttonStyles";
import { FormSection } from "@/components/ui/FormSection";
import { TextField } from "@/components/ui/TextField";

import { LanguageModeChoice } from "./LanguageModeChoice";
import { LanguageRow } from "./LanguageRow";
import type { LanguageMode } from "./LanguageModeChoice";

type SiteLanguageFieldsProps = {
  language: SiteLanguage;
  currency: SiteCurrency;
  /** The other languages and their currencies; left out on "Add a site" (a new site starts with one language). */
  extraLanguages?: SiteLanguage[];
  languageCurrencies?: Partial<Record<SiteLanguage, SiteCurrency>>;
  /** A live site: its main language and currency are shown without letting them change (its pages and prices are in them). */
  isLocked: boolean;
  /** A live site's other languages with a page published in them: kept (their addresses may be in Google), their currency may change. */
  publishedLanguages?: readonly SiteLanguage[];
  /** Why a website can't have other languages (its code shows one), shown under its language. */
  oneLanguageNote?: string;
  /** The languages the website's code has words for (SITE_CODE_LANGUAGES): the only ones its other rows offer. */
  availableLanguages?: readonly SiteLanguage[];
  errors: Record<string, string | undefined>;
};

type Row = { language: SiteLanguage; currency: SiteCurrency };

/**
 * The website's languages, each with its currency (decided 2026-11-15; several languages 2026-11-29; a currency per
 * language 2026-11-30). "One language": the language and its currency. "Several languages": a list of languages, each
 * with its own currency (English · US dollars, German · Euros…), the first the main one (addresses without a prefix);
 * the others get their own addresses (/de/…) and their prices are typed in their currency in the trek editor. A live
 * site keeps its main language and currency, and another language while a page is published in it (2026-11-30); it may
 * add a language, remove one with nothing published, and change another language's currency (prices stay exact).
 */
export const SiteLanguageFields = ({
  language,
  currency,
  extraLanguages,
  languageCurrencies = {},
  isLocked,
  publishedLanguages = [],
  oneLanguageNote,
  availableLanguages = SITE_LANGUAGES,
  errors,
}: SiteLanguageFieldsProps) => {
  const canHaveSeveral = extraLanguages !== undefined;
  const savedExtras = (extraLanguages ?? []).map((value): Row => ({ language: value, currency: languageCurrencies[value] ?? currency }));
  const [mode, setMode] = useState<LanguageMode>(savedExtras.length > 0 ? "multi" : "single");
  const [main, setMain] = useState<Row>({ language, currency });
  const [extras, setExtras] = useState<Row[]>(savedExtras);
  const kept = isLocked ? (extraLanguages ?? []).filter((value) => publishedLanguages.includes(value)) : [];
  const isSeveral = canHaveSeveral && mode === "multi";
  const used = [main.language, ...extras.map((row) => row.language)];
  const unused = availableLanguages.filter((value) => !used.includes(value));

  const changeExtra = (index: number, row: Row) => setExtras((rows) => rows.map((item, at) => (at === index ? row : item)));
  const addLanguage = () => unused[0] && setExtras((rows) => [...rows, { language: unused[0], currency: main.currency }]);
  const removeLanguage = (index: number) => setExtras((rows) => rows.filter((_, at) => at !== index));

  return (
    <FormSection
      title="Languages and currency"
      hint={
        isLocked
          ? "A live website keeps its main language and currency, and another language while a page is published in it. You can add a language, remove one with nothing published, and change another language's currency."
          : "Type the website's treks, pages and blogs in the main language, and each language's prices in its currency. Fixed once the site is live."
      }
    >
      {canHaveSeveral && (kept.length > 0 ? <input type="hidden" name="languageMode" value="multi" /> : <LanguageModeChoice mode={mode} onChange={setMode} />)}

      {isLocked ? (
        <div className="grid gap-3 tablet:grid-cols-2">
          <TextField name="languageShown" label={isSeveral ? "Main language" : "Language"} defaultValue={SITE_LANGUAGE_LABELS[language]} isReadOnly />
          <TextField name="currencyShown" label="Its currency" defaultValue={SITE_CURRENCY_LABELS[currency]} isReadOnly />
        </div>
      ) : (
        <LanguageRow
          role="main"
          label={isSeveral ? "Main language" : "Language"}
          row={main}
          languageOptions={SITE_LANGUAGES.filter((value) => value === main.language || !extras.some((row) => row.language === value))}
          onChange={setMain}
          errors={errors}
        />
      )}

      {oneLanguageNote && <p className="m-0 text-body-sm text-muted-foreground">{oneLanguageNote}</p>}

      {isSeveral && (
        <>
          {extras.map((row, index) => (
            <LanguageRow
              key={`${index}-${row.language}`}
              role="extra"
              label="Also in"
              row={row}
              languageOptions={availableLanguages.filter((value) => value === row.language || !used.includes(value))}
              isKept={kept.includes(row.language)}
              onChange={(next) => changeExtra(index, next)}
              onRemove={() => removeLanguage(index)}
              errors={errors}
            />
          ))}
          {unused.length > 0 && (
            <button type="button" onClick={addLanguage} className={`${secondaryButton} self-start`}>
              + Add a language
            </button>
          )}
          <p className="m-0 text-body-sm text-muted-foreground">
            Each other language has its own addresses (/de/…) and its own currency. Its pages show once their text in it is published, and its prices once
            they are typed in its currency in the trek editor (until then the main currency&apos;s). The website never converts prices.
          </p>
        </>
      )}
    </FormSection>
  );
};
