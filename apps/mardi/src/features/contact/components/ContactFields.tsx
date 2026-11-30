import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

import { useWords } from "@/lib/i18n/useWords";

import { CONTACT_FORM_WORDS } from "../contactFormWords";

// 16px text (design: `.control`); smaller makes iPhones zoom in when a field is tapped.
const CONTROL =
  "w-full rounded-[10px] border border-solid bg-snow px-3 text-base text-text placeholder:text-muted focus:border-forest focus:shadow-[0_0_0_3px_rgb(75_98_70/0.15)] focus:outline-none aria-invalid:border-error";

type FieldProps = { name: string; label: string; error?: string; isOptional?: boolean; hint?: string };

/** The label over its control (design: `.field label`, small capitals), and under it a hint or what is wrong. */
const Field = ({ name, label, error, isOptional, hint, children }: FieldProps & { children: ReactNode }) => {
  const { optional } = useWords(CONTACT_FORM_WORDS);
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={`contact-${name}`} className="text-fine font-bold tracking-[0.04em] text-label uppercase">
        {label}
        {isOptional && <span className="font-normal tracking-normal normal-case"> {optional}</span>}
      </label>
      {children}
      {error ? (
        <p id={`contact-${name}-error`} className="text-sm leading-5 font-semibold text-error">
          {error}
        </p>
      ) : (
        hint && <p className="text-sm leading-5 text-muted">{hint}</p>
      )}
    </div>
  );
};

const describedBy = (name: string, error?: string) => ({ "aria-invalid": error ? true : undefined, "aria-describedby": error ? `contact-${name}-error` : undefined });

export const TextField = ({ name, label, error, isOptional, hint, ...input }: FieldProps & InputHTMLAttributes<HTMLInputElement>) => (
  <Field name={name} label={label} error={error} isOptional={isOptional} hint={hint}>
    <input id={`contact-${name}`} name={name} required={!isOptional} {...describedBy(name, error)} {...input} className={`${CONTROL} min-h-11.5 ${error ? "" : "border-control"}`} />
  </Field>
);

export const SelectField = ({ name, label, error, isOptional, hint, options, ...select }: FieldProps & { options: readonly string[] } & SelectHTMLAttributes<HTMLSelectElement>) => (
  <Field name={name} label={label} error={error} isOptional={isOptional} hint={hint}>
    <select id={`contact-${name}`} name={name} {...describedBy(name, error)} {...select} className={`${CONTROL} min-h-11.5 cursor-pointer ${error ? "" : "border-control"}`}>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  </Field>
);

export const TextAreaField = ({ name, label, error, isOptional, hint, ...area }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <Field name={name} label={label} error={error} isOptional={isOptional} hint={hint}>
    <textarea id={`contact-${name}`} name={name} required={!isOptional} {...describedBy(name, error)} {...area} className={`${CONTROL} min-h-32.5 resize-y py-2.5 ${error ? "" : "border-control"}`} />
  </Field>
);
