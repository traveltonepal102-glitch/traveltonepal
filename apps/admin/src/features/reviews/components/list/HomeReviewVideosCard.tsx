"use client";

import { Icon } from "@ttn/ui/icon";
import { cn } from "@ttn/ui/lib/utils";
import { startTransition, useActionState, useState } from "react";
import type { FormEvent } from "react";

import type { EditorSaveAction, EditorSaveState } from "@/components/editor/types";
import { ghostIconButton, secondaryButton } from "@/components/ui/buttonStyles";
import { PhotoImage } from "@/features/photos/components/PhotoImage";

import type { HomeReviewVideo } from "../../types";

const IDLE: EditorSaveState = { status: "idle" };

const moved = <Item,>(items: Item[], from: number, to: number) => {
  if (to < 0 || to >= items.length) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
};

/**
 * "Videos on the home page" (Travel To Nepal only): which of the treks' video reviews the home page section shows, and
 * in which order (the first plays big). The videos themselves are added in each trek's editor. Not <form action>:
 * React would reset the list after saving.
 */
export const HomeReviewVideosCard = ({ videos, saveAction }: { videos: HomeReviewVideo[]; saveAction: EditorSaveAction }) => {
  const [state, action, isSaving] = useActionState(saveAction, IDLE);
  const [rows, setRows] = useState(videos);
  const onHome = rows.filter((row) => row.isOnHome).length;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  };
  const toggle = (id: string) => setRows((current) => current.map((row) => (row.id === id ? { ...row, isOnHome: !row.isOnHome } : row)));

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-3 rounded-lg border border-solid border-border bg-surface p-4">
      <div>
        <h2 className="m-0 font-display text-body font-bold text-ink">Video reviews on the home page</h2>
        <p className="m-0 mt-0.5 text-caption text-muted-foreground">
          Tick the videos the home page shows, top to bottom: the first one plays big. Add video reviews in each trek&apos;s editor (section &ldquo;Video reviews&rdquo;). {onHome} on the home page.
        </p>
      </div>
      {rows.length === 0 && <p className="m-0 rounded-md bg-page px-3 py-4 text-caption text-muted-foreground">No video reviews yet. Add them in a trek&apos;s editor first.</p>}
      <ol className="m-0 flex list-none flex-col gap-2 p-0">
        {rows.map((row, index) => (
          <li key={row.id} className={cn("flex items-center gap-3 rounded-md border border-solid p-2", row.isOnHome ? "border-brand bg-brand-tint" : "border-border bg-page")}>
            {row.isOnHome && <input type="hidden" name="homeVideoId" value={row.id} />}
            <span className="flex aspect-video w-24 flex-none overflow-hidden rounded bg-navy">
              {row.cover && <PhotoImage photo={row.cover} alt="" sizes="96px" className="block h-full w-full object-cover" />}
            </span>
            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5">
              <input type="checkbox" checked={row.isOnHome} onChange={() => toggle(row.id)} className="size-4 flex-none accent-brand" />
              <span className="min-w-0">
                <span className="block truncate text-body-sm font-bold text-ink">{row.name}</span>
                <span className="block truncate text-caption text-muted-foreground">{row.trekName}</span>
              </span>
            </label>
            <span className="flex gap-0.5">
              <button type="button" className={ghostIconButton} aria-label={`Move ${row.name}'s video up`} disabled={index === 0} onClick={() => setRows((current) => moved(current, index, index - 1))}>
                <Icon name="arrow_upward" size={18} />
              </button>
              <button
                type="button"
                className={ghostIconButton}
                aria-label={`Move ${row.name}'s video down`}
                disabled={index === rows.length - 1}
                onClick={() => setRows((current) => moved(current, index, index + 1))}
              >
                <Icon name="arrow_downward" size={18} />
              </button>
            </span>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={isSaving || rows.length === 0} className={secondaryButton}>
          {isSaving ? "Saving…" : "Save home page videos"}
        </button>
        <p role="status" className={cn("m-0 text-xs font-semibold", state.status === "error" ? "text-danger" : "text-whatsapp")}>
          {state.status === "saved" && "Saved. The website shows it within seconds."}
          {state.status === "error" && state.message}
        </p>
      </div>
    </form>
  );
};
