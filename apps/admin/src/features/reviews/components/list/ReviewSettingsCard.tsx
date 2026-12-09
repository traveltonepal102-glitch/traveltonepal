"use client";

import { Icon } from "@ttn/ui/icon";
import { cn } from "@ttn/ui/lib/utils";
import { startTransition, useActionState, useState } from "react";
import type { FormEvent } from "react";

import type { EditorSaveAction, EditorSaveState } from "@/components/editor/types";
import { primaryButton } from "@/components/ui/buttonStyles";

import { REVIEW_STYLES } from "../../constants";
import type { ReviewSiteSettings } from "../../types";
import { ReviewBusinessFields } from "./ReviewBusinessFields";
import { ReviewLookPreview } from "./ReviewLookPreview";
import { StepLegend } from "./StepLegend";

const IDLE: EditorSaveState = { status: "idle" };

type ReviewSettingsCardProps = {
  site: { id: string; name: string };
  /** What is saved for this website. */
  settings: ReviewSiteSettings;
  /** saveReviewSettings bound to the website. */
  saveAction: EditorSaveAction;
};

/** "Now: Google style · Trek Langtang Private Limited · 5.0 ★ from 10 reviews", what the website shows today. */
const savedLine = ({ style, business }: ReviewSiteSettings) => {
  const look = REVIEW_STYLES.find((item) => item.value === style)?.label ?? style;
  if (!business) return `${look} · no Google business, so no rating`;
  const rating = business.rating === null ? "no rating typed" : `${business.rating.toFixed(1)} ★ from ${business.reviewCount ?? 0} reviews`;
  return `${look} · ${business.name} · ${rating}`;
};

/**
 * "Reviews on <website>", for the website "Working on" shows only: 1. the cards' style, 2. its own Google business
 * (name, reviews link, overall rating and count). Saved for that website only. Folded until opened: its heading says
 * what is saved now (and that a change isn't saved, once folded with one). The page gives it a fresh `key` per
 * website, so one website's details never show under another's name. Not <form action>: React would reset the fields.
 */
export const ReviewSettingsCard = ({ site, settings, saveAction }: ReviewSettingsCardProps) => {
  const [state, action, isSaving] = useActionState(saveAction, IDLE);
  /** Changed since the last Save: "Saved" would then be untrue. */
  const [isEdited, setIsEdited] = useState(false);
  const errors = state.status === "error" ? state.fieldErrors : {};

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsEdited(false);
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  };

  return (
    <form noValidate onSubmit={submit} onChange={() => setIsEdited(true)} className="rounded-lg border border-solid border-border bg-surface p-5">
      <details className="group">
        <summary className="flex cursor-pointer list-none items-start gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
          <span className="flex size-10 flex-none items-center justify-center rounded-lg bg-brand-tint text-brand">
            <Icon name="web" size={22} />
          </span>
          <span className="min-w-0 flex-1">
            <h2 className="m-0 font-display text-[18px] font-bold text-ink">Reviews on {site.name}</h2>
            <span className="mt-0.5 block text-caption text-muted-foreground">Saved for {site.name} only. To see or change another website&apos;s, pick it in “Working on”.</span>
            <span className="mt-2 inline-flex items-start gap-1.5 rounded-md bg-muted px-2.5 py-1 text-xs font-semibold text-text">
              <Icon name="check_circle" size={14} className="mt-px flex-none text-whatsapp" />
              Now: {savedLine(settings)}
            </span>
            {isEdited && <span className="mt-2 ml-2 inline-block rounded-md bg-saffron-tint px-2.5 py-1 text-xs font-semibold text-saffron-ink group-open:hidden">Changes not saved yet</span>}
          </span>
          <span className="flex flex-none items-center gap-1 text-caption font-semibold text-brand">
            <span className="group-open:hidden">Edit</span>
            <span className="hidden group-open:inline">Close</span>
            <Icon name="keyboard_arrow_down" size={22} className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </span>
        </summary>

        <div className="mt-6 flex flex-col gap-6">
          <fieldset className="m-0 min-w-0 border-0 p-0">
            <StepLegend step={1} title="Card style">
              How each review card looks. The website&apos;s carousels and grids stay as they are.
            </StepLegend>
            <div className="grid gap-3 tablet:grid-cols-2">
              {REVIEW_STYLES.map((style) => (
                <label
                  key={style.value}
                  className="flex cursor-pointer flex-col gap-3 rounded-lg border-2 border-solid border-border bg-surface p-3.5 hover:border-line-strong has-checked:border-brand has-checked:bg-brand-tint/30 has-focus-visible:outline-2 has-focus-visible:outline-ring"
                >
                  <span className="flex items-center gap-2.5">
                    <input type="radio" name="style" value={style.value} defaultChecked={settings.style === style.value} className="size-4 flex-none accent-brand" />
                    <span className="font-semibold text-ink">{style.label}</span>
                  </span>
                  <ReviewLookPreview look={style.value} />
                  <span className="text-caption text-muted-foreground">{style.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <ReviewBusinessFields siteName={site.name} business={settings.business} errors={errors} />

          <div className="flex flex-wrap items-center gap-3 border-t border-solid border-border pt-4">
            <button type="submit" disabled={isSaving} className={primaryButton}>
              {isSaving ? "Saving…" : `Save for ${site.name}`}
            </button>
            <p role="status" className={cn("m-0 text-caption font-semibold", state.status === "error" ? "text-danger" : isEdited ? "text-muted-foreground" : "text-whatsapp")}>
              {isEdited && "Not saved yet."}
              {!isEdited && state.status === "saved" && `Saved. ${site.name} shows it within seconds.`}
              {!isEdited && state.status === "error" && state.message}
            </p>
          </div>
        </div>
      </details>
    </form>
  );
};
