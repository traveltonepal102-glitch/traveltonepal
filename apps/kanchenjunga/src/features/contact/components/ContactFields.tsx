import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

// 16px text: smaller makes iPhones zoom in when a field is tapped. Design (`field`): 1.5px border, 6px corners, red when focused.
const CONTROL =
  "w-full rounded-brand border-[1.5px] border-solid bg-white px-3.5 text-base text-charcoal placeholder:text-muted focus-visible:border-rhodo focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-rhodo/25 aria-invalid:border-error";

type FieldProps = { name: string; label: string; error?: string; isOptional?: boolean; hint?: string };

/** The label over its control (a needed field marked "*", as the form's intro says), and under it a hint or what is wrong. */
const Field = ({ name, label, error, isOptional, hint, children }: FieldProps & { children: ReactNode }) => (
  <div className="flex min-w-0 flex-col gap-2">
    <label htmlFor={`contact-${name}`} className="text-[15px] leading-5.5 font-semibold text-charcoal">
      {label}
      {!isOptional && <span aria-hidden="true"> *</span>}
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

const describedBy = (name: string, error?: string) => ({ "aria-invalid": error ? true : undefined, "aria-describedby": error ? `contact-${name}-error` : undefined });

export const TextField = ({ name, label, error, isOptional, hint, ...input }: FieldProps & InputHTMLAttributes<HTMLInputElement>) => (
  <Field name={name} label={label} error={error} isOptional={isOptional} hint={hint}>
    <input id={`contact-${name}`} name={name} required={!isOptional} {...describedBy(name, error)} {...input} className={`${CONTROL} min-h-12 ${error ? "" : "border-field"}`} />
  </Field>
);

export const SelectField = ({ name, label, error, isOptional, hint, options, ...select }: FieldProps & { options: readonly string[] } & SelectHTMLAttributes<HTMLSelectElement>) => (
  <Field name={name} label={label} error={error} isOptional={isOptional} hint={hint}>
    <select id={`contact-${name}`} name={name} {...describedBy(name, error)} {...select} className={`${CONTROL} min-h-12 cursor-pointer ${error ? "" : "border-field"}`}>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  </Field>
);

export const TextAreaField = ({ name, label, error, isOptional, hint, ...area }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <Field name={name} label={label} error={error} isOptional={isOptional} hint={hint}>
    <textarea id={`contact-${name}`} name={name} required={!isOptional} {...describedBy(name, error)} {...area} className={`${CONTROL} min-h-32.5 resize-y py-3 ${error ? "" : "border-field"}`} />
  </Field>
);
