"use client";

import { cn } from "@ttn/ui/lib/utils";
import { useId, useState } from "react";

import { FieldError } from "@/components/ui/FieldError";
import { FormSection } from "@/components/ui/FormSection";
import { inputClass, labelClass } from "@/components/ui/formStyles";
import { TextField } from "@/components/ui/TextField";
import type { FieldErrors } from "@/lib/forms/fieldErrors";

import { TREK_LIMITS as LIMIT } from "../../../constants";
import type { TrekValues } from "../../../types";

type TrailUpdateCardProps = {
  values: TrekValues;
  errors: FieldErrors;
};

/** Today in Nepal, "2026-12-04": the day a note is written on. */
const todayInNepal = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());

/**
 * "Trail update" (2026-12-04, Tamang Heritage Trail's design): a short note at the top of the trek page about the trail's
 * state now, with the day it was last checked. Empty = no note. The day starts as today once a note is typed.
 */
export const TrailUpdateCard = ({ values, errors }: TrailUpdateCardProps) => {
  const id = useId();
  const [note, setNote] = useState(values.trailUpdate);
  const [day, setDay] = useState(values.trailUpdateOn);
  const showNote = (text: string) => {
    setNote(text);
    if (text.trim() && !day) setDay(todayInNepal());
  };

  return (
    <FormSection title="Trail update" hint="A short note at the top of the trek page about the trail now: a closed bridge, a reopened section, snow on a pass. Leave it empty when there is nothing to say.">
      <TextField
        name="trailUpdate"
        label="Note"
        value={note}
        onValueChange={showNote}
        multiline
        rows={3}
        maxLength={LIMIT.trailUpdate}
        showCount
        placeholder="The trail reopened in late October after a temporary bridge was built at Syabrubesi."
        error={errors.trailUpdate}
      />
      <div className="flex flex-col gap-1.5 tablet:max-w-60">
        <label htmlFor={`${id}-day`} className={labelClass}>
          Last checked <span className="font-medium text-muted-foreground">(Nepal date)</span>
        </label>
        <input
          id={`${id}-day`}
          type="date"
          name="trailUpdateOn"
          value={note.trim() ? day : ""}
          onChange={(event) => setDay(event.target.value)}
          disabled={!note.trim()}
          aria-invalid={errors.trailUpdateOn ? true : undefined}
          aria-describedby={errors.trailUpdateOn ? `${id}-day-error` : undefined}
          className={cn(inputClass, "cursor-pointer disabled:opacity-60")}
        />
        <span className="text-xs text-muted-foreground">Shown as “Updated 12 Nov 2026” after the note.</span>
        <FieldError id={`${id}-day-error`} message={errors.trailUpdateOn} />
      </div>
    </FormSection>
  );
};
