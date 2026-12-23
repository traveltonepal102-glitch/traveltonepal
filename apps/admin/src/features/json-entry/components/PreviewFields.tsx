import type { ReactNode } from "react";

import { richTextToPlainText } from "@/lib/richText/richText";
import type { RichTextDoc } from "@/lib/richText/richText";

import type { EntryField, EntryValues } from "../lib/entryFields";
import { itemNameOf } from "../lib/entryFields";
import { RichTextPreview } from "./RichTextPreview";

type PreviewFieldsProps = {
  fields: readonly EntryField[];
  values: EntryValues;
  /** At the top level every field shows, "Not given" too; inside a day or a section only what is given. */
  showsMissing?: boolean;
};

const Counter = ({ length, max }: { length: number; max: number }) => (
  <span className={`text-caption tabular-nums ${length > max * 0.9 ? "font-bold text-saffron-ink" : "text-muted-foreground"}`}>
    {length} / {max} characters
  </span>
);

const Chip = ({ children }: { children: ReactNode }) => <span className="rounded-full bg-muted px-2.5 py-0.5 text-caption font-bold text-text">{children}</span>;

const optionLabel = (field: Extract<EntryField, { kind: "choice" | "choices" }>, value: string) => field.options.find((option) => option.value === value)?.label ?? value;

const ItemBlock = ({ title, children }: { title: string; children: ReactNode }) => (
  <li className="rounded-lg border border-solid border-border bg-page p-3.5">
    <p className="m-0 mb-2.5 text-caption font-bold tracking-wider text-muted-foreground uppercase">{title}</p>
    {children}
  </li>
);

/** One field's value as it reads, with its character count where the editor has a limit. */
const FieldValue = ({ field, value }: { field: EntryField; value: unknown }) => {
  switch (field.kind) {
    case "text":
      return (
        <div className="flex flex-col gap-1">
          <p className="m-0 whitespace-pre-wrap text-ink">{value as string}</p>
          <Counter length={(value as string).length} max={field.max} />
        </div>
      );
    case "markdown":
      return (
        <div className="flex flex-col gap-1">
          <RichTextPreview doc={value as RichTextDoc} />
          <Counter length={richTextToPlainText(value as RichTextDoc).length} max={field.max} />
        </div>
      );
    case "number":
    case "date":
      return <p className="m-0 text-ink tabular-nums">{String(value)}</p>;
    case "yesNo":
      return <p className="m-0 text-ink">{value ? "Yes" : "No"}</p>;
    case "choice":
      return <p className="m-0 text-ink">{optionLabel(field, value as string)}</p>;
    case "choices":
      return <div className="flex flex-wrap gap-1.5">{(value as string[]).map((each, index) => <Chip key={index}>{optionLabel(field, each)}</Chip>)}</div>;
    case "texts":
      return <ul className="m-0 flex list-disc flex-col gap-1 pl-5 text-ink">{(value as string[]).map((each, index) => <li key={index}>{each}</li>)}</ul>;
    case "grid":
      return (
        <table className="w-full border-collapse text-body-sm">
          <tbody>
            {(value as string[][]).map((row, rowIndex) => (
              <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex} className="border border-solid border-border p-2 align-top">{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      );
    case "list":
      return (
        <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
          {(value as EntryValues[]).map((item, index) => (
            <ItemBlock key={index} title={itemNameOf(field, index)}>
              <PreviewFields fields={field.fields} values={item} />
            </ItemBlock>
          ))}
        </ol>
      );
    case "sections":
      return (
        <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
          {(value as EntryValues[]).map((section, index) => {
            const kind = field.sectionKinds.find((each) => each.type === section.type);
            return (
              <ItemBlock key={index} title={`Section ${index + 1} · ${kind?.name ?? String(section.type)}`}>
                <PreviewFields fields={kind?.fields ?? []} values={section} />
              </ItemBlock>
            );
          })}
        </ol>
      );
  }
};

/** Fields as label and value rows, as the editor names them; lists and sections nest. */
export const PreviewFields = ({ fields, values, showsMissing = false }: PreviewFieldsProps) => (
  <dl className="m-0 grid grid-cols-[minmax(10rem,14rem)_1fr] gap-x-5 gap-y-3.5 max-tablet:grid-cols-1 max-tablet:gap-y-1.5">
    {fields.map((field) => {
      const value = values[field.key];
      if (value === undefined && !showsMissing) return null;
      return (
        <div key={field.key} className="contents">
          <dt className="pt-0.5 text-label text-text max-tablet:pt-2">{field.label}</dt>
          <dd className="m-0 min-w-0">{value === undefined ? <span className="text-subtle">Not given (add it in the editor if needed)</span> : <FieldValue field={field} value={value} />}</dd>
        </div>
      );
    })}
  </dl>
);
