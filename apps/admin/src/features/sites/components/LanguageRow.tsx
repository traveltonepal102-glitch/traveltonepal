"use client";

import { SITE_CURRENCIES, SITE_CURRENCY_LABELS, SITE_LANGUAGE_LABELS, isSiteCurrency, isSiteLanguage } from "@ttn/config/siteLanguage";
import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";

import { secondaryButton } from "@/components/ui/buttonStyles";
import { SelectField } from "@/components/ui/SelectField";
import { TextField } from "@/components/ui/TextField";

type Row = { language: SiteLanguage; currency: SiteCurrency };

type LanguageRowProps = {
  /** "main": the website's main language (form fields language, currency); "extra": another one (extraLanguages, currency_<language>). */
  role: "main" | "extra";
  label: string;
  row: Row;
  /** The languages this row may switch to (the ones no other row has). */
  languageOptions: readonly SiteLanguage[];
  /** A live website's language with a page published in it: shown and sent along, never removed; its currency may change. */
  isKept?: boolean;
  onChange: (row: Row) => void;
  onRemove?: () => void;
  errors: Record<string, string | undefined>;
};

const CURRENCY_OPTIONS = SITE_CURRENCIES.map((value) => ({ value, label: SITE_CURRENCY_LABELS[value] }));

/** One language of the website with its currency, e.g. "German · Euros (€)", and "Remove" for another language. */
export const LanguageRow = ({ role, label, row, languageOptions, isKept = false, onChange, onRemove, errors }: LanguageRowProps) => {
  const languageName = role === "main" ? "language" : "extraLanguages";
  const currencyName = role === "main" ? "currency" : `currency_${row.language}`;

  return (
    <div className="grid items-end gap-3 tablet:grid-cols-[1fr_1fr_auto]">
      {isKept ? (
        <>
          <input type="hidden" name={languageName} value={row.language} />
          <TextField
            name={`languageShown_${row.language}`}
            label={label}
            defaultValue={SITE_LANGUAGE_LABELS[row.language]}
            isReadOnly
          />
        </>
      ) : (
        <SelectField
          name={languageName}
          label={label}
          options={languageOptions.map((value) => ({ value, label: SITE_LANGUAGE_LABELS[value] }))}
          defaultValue={row.language}
          onValueChange={(value) => isSiteLanguage(value) && onChange({ ...row, language: value })}
          error={role === "main" ? errors.language : errors.extraLanguages}
        />
      )}
      <SelectField
        name={currencyName}
        label="Its currency"
        options={CURRENCY_OPTIONS}
        defaultValue={row.currency}
        onValueChange={(value) => isSiteCurrency(value) && onChange({ ...row, currency: value })}
        error={role === "main" ? errors.currency : undefined}
      />
      {onRemove && !isKept ? (
        <button type="button" onClick={onRemove} className={secondaryButton}>
          Remove
        </button>
      ) : (
        <span aria-hidden="true" className="max-tablet:hidden" />
      )}
      {isKept && <p className="m-0 text-body-sm text-muted-foreground tablet:col-span-3">Pages are published in {SITE_LANGUAGE_LABELS[row.language]}: unpublish them to remove it.</p>}
    </div>
  );
};
