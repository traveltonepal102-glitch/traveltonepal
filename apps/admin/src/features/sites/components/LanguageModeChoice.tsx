"use client";

import { Icon } from "@ttn/ui/icon";
import { cn } from "@ttn/ui/lib/utils";

import { labelClass } from "@/components/ui/formStyles";

export type LanguageMode = "single" | "multi";

const OPTIONS: { value: LanguageMode; label: string }[] = [
  { value: "single", label: "One language" },
  { value: "multi", label: "Several languages" },
];

/**
 * "One language" or "Several languages" (form field languageMode): real radio buttons, controlled so the fields below
 * follow the choice at once; styled as the admin's chips.
 */
export const LanguageModeChoice = ({ mode, onChange }: { mode: LanguageMode; onChange: (mode: LanguageMode) => void }) => (
  <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
    <legend className={cn(labelClass, "mb-1.5 p-0")}>Languages</legend>
    <div className="flex flex-wrap gap-2">
      {OPTIONS.map((option) => (
        <label key={option.value} className="cursor-pointer">
          <input type="radio" name="languageMode" value={option.value} checked={mode === option.value} onChange={() => onChange(option.value)} className="peer sr-only" />
          <span className="inline-flex min-h-8.5 items-center gap-1.5 rounded-full border border-solid border-input bg-surface px-3.5 text-caption font-bold text-text peer-checked:border-brand peer-checked:bg-brand peer-checked:text-on-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring hover:border-brand">
            {mode === option.value && <Icon name="check" size={16} />}
            {option.label}
          </span>
        </label>
      ))}
    </div>
  </fieldset>
);
