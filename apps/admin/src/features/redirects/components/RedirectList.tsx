"use client";

import { REDIRECT_LIMITS } from "@ttn/config/redirectPaths";
import { Icon } from "@ttn/ui/icon";
import { cn } from "@ttn/ui/lib/utils";
import { useState } from "react";

import { secondaryButton } from "@/components/ui/buttonStyles";
import { FieldError } from "@/components/ui/FieldError";
import { FormSection } from "@/components/ui/FormSection";
import { inputClass } from "@/components/ui/formStyles";
import type { FieldErrors } from "@/lib/forms/fieldErrors";

import { toOldPath } from "../lib/redirectInput";
import type { LivePage, Redirect } from "../types";
import { RedirectRowFields } from "./RedirectRowFields";

type Row = Redirect & { id: string };

type RedirectListProps = {
  redirects: Redirect[];
  livePages: LivePage[];
  errors: FieldErrors;
  onEdit: () => void;
};

/** A search box shows from this many redirects on. */
const SEARCH_FROM = 8;

const matches = (row: Row, query: string) => !query || `${row.fromPath} ${row.toPath}`.toLowerCase().includes(query);

/** The website's redirects: add, change and remove them (saved with the screen's Save), and find one by address. */
export const RedirectList = ({ redirects, livePages, errors, onEdit }: RedirectListProps) => {
  const [rows, setRows] = useState<Row[]>(() => redirects.map((redirect, index) => ({ ...redirect, id: `saved-${index}` })));
  const [query, setQuery] = useState("");
  const pageAt = new Map(livePages.map((page) => [page.path, page]));
  const search = query.trim().toLowerCase();

  const update = (next: Row[]) => {
    setRows(next);
    onEdit();
  };

  // A new redirect goes first, so it is in view however long the list is.
  const add = () => {
    setQuery("");
    update([{ id: crypto.randomUUID(), fromPath: "", toPath: "", isPermanent: true }, ...rows]);
  };

  const errorsAt = (index: number) => ({ fromPath: errors[`redirects.${index}.fromPath`], toPath: errors[`redirects.${index}.toPath`] });

  return (
    <FormSection
      title={rows.length === 1 ? "1 redirect" : `${rows.length} redirects`}
      hint="Type the old address as a path (/home-page) or paste the old page's whole address. Where it leads: a page of this website (/treks) or another website (https://…)."
      aside={
        <button type="button" className={cn(secondaryButton, "min-h-8 px-2.5 text-caption")} onClick={add} disabled={rows.length >= REDIRECT_LIMITS.perSite}>
          <Icon name="add" size={16} />
          Add a redirect
        </button>
      }
    >
      {rows.length >= SEARCH_FROM && (
        <label className="relative block max-w-90">
          <span className="sr-only">Find a redirect</span>
          <Icon name="search" size={18} className="pointer-events-none absolute top-3 left-3 text-muted-foreground" />
          {/* Finding isn't editing (the form's change stays "saved"), and Enter here doesn't save. */}
          <input
            type="search"
            value={query}
            onChange={(event) => {
              event.stopPropagation();
              setQuery(event.target.value);
            }}
            onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
            placeholder="Find an address"
            className={cn(inputClass, "pl-9")}
          />
        </label>
      )}
      {rows.length === 0 ? (
        <p className="m-0 text-muted-foreground">No redirects on this website yet.</p>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {rows.map((row, index) => {
            const rowErrors = errorsAt(index);
            // Filtered out rows stay in the form (they are saved too); a row with a problem always shows.
            const isHidden = !matches(row, search) && !rowErrors.fromPath && !rowErrors.toPath;
            return (
              <RedirectRowFields
                key={row.id}
                number={index + 1}
                isHidden={isHidden}
                fromPath={row.fromPath}
                toPath={row.toPath}
                isPermanent={row.isPermanent}
                livePage={pageAt.get(toOldPath(row.fromPath))}
                errors={rowErrors}
                onChange={(change) => update(rows.map((other) => (other.id === row.id ? { ...other, ...change } : other)))}
                onRemove={() => update(rows.filter((other) => other.id !== row.id))}
              />
            );
          })}
        </ul>
      )}
      <FieldError id="redirects-error" message={errors.redirects} />
    </FormSection>
  );
};
