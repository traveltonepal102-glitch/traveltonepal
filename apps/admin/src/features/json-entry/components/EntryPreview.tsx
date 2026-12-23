import { Icon } from "@ttn/ui/icon";

import type { EntryType, EntryValues } from "../lib/entryFields";
import { allFields } from "../lib/entryFields";
import { PreviewFields } from "./PreviewFields";

type EntryPreviewProps = { type: EntryType; values: EntryValues; languageName: string };

/** "3 days · 5 group sizes": the lists that have items, to see at a glance that nothing went missing. */
const listCounts = (type: EntryType, values: EntryValues) =>
  allFields(type).flatMap((field) => {
    const items = values[field.key];
    if (!Array.isArray(items) || !items.length || (field.kind !== "list" && field.kind !== "sections")) return [];
    // "Day" → "day", but "FAQ topic" keeps its capitals.
    const noun = field.kind === "list" ? field.itemName.replace(/^[A-Z](?![A-Z])/, (first) => first.toLowerCase()) : "section";
    return [`${items.length} ${items.length === 1 ? noun : `${noun}s`}`];
  });

/**
 * The checked JSON laid out as the editor's sections: every field with its label, its text and its length,
 * "Not given" for what the JSON left out. Read only: nothing here is saved.
 */
export const EntryPreview = ({ type, values, languageName }: EntryPreviewProps) => {
  const fields = allFields(type);
  const given = fields.filter((field) => values[field.key] !== undefined).length;
  const counts = listCounts(type, values);

  return (
    <div className="flex flex-col gap-4">
      <div role="status" className="flex gap-3 rounded-xl border border-solid border-[#bbf7d0] bg-green-tint px-3.5 py-3 text-ink">
        <Icon name="check_circle" size={20} className="mt-px flex-none text-whatsapp" />
        <div className="flex flex-col gap-0.5">
          <p className="m-0 font-bold">Everything checks out. Read it through below, then save it as a draft.</p>
          <p className="m-0 text-caption text-text">
            {languageName} · {given} of {fields.length} fields filled in{counts.length ? ` · ${counts.join(" · ")}` : ""}
          </p>
        </div>
      </div>

      {type.groups.map((group) => (
        <section key={group.label} className="rounded-xl border border-solid border-border bg-surface p-5 max-tablet:p-4">
          <h3 className="m-0 mb-4 font-display text-lg font-extrabold text-ink">{group.label}</h3>
          <PreviewFields fields={group.fields} values={values} showsMissing />
        </section>
      ))}

      <p className="m-0 flex gap-2 rounded-lg bg-muted px-3.5 py-3 text-body-sm text-text">
        <Icon name="info" size={20} className="flex-none text-muted-foreground" />
        Fields not given start as in a new {type.noun}. Photos and links to other items (guides, similar treks, author…) are added in the editor after saving.
      </p>
    </div>
  );
};
