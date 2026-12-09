"use client";

import { cn } from "@ttn/ui/lib/utils";
import { useId } from "react";

import { FormGroup } from "@/components/editor/FormGroup";
import { FieldError } from "@/components/ui/FieldError";
import { hintClass, inputClass, labelClass } from "@/components/ui/formStyles";
import { SelectField } from "@/components/ui/SelectField";
import { TextField } from "@/components/ui/TextField";
import { PersonPhotoField } from "@/features/photos/components/PersonPhotoField";
import type { Photo } from "@/features/photos/types";
import type { FieldErrors } from "@/lib/forms/fieldErrors";
import { todayInNepal } from "@/utils/formatDateTime";

import { REVIEW_LIMITS as LIMIT, REVIEW_SOURCES, STAR_OPTIONS } from "../../constants";
import type { ReviewValues, ReviewWebsite } from "../../types";

const GOOGLE_STEPS = [
  "Open Google Maps (app or maps.google.com), search for the business and open its Reviews.",
  "Find the review and tap “More” so the whole text shows.",
  "Tap ⋮ (three dots) on the review › Share review › Copy link. Paste it in “Link to this review”.",
  "Copy the name above the review, count the filled stars, and note when it was written (“2 months ago”).",
  "Copy the text and paste it in “Review text”, word for word.",
];

/** Step by step, where each field's value is on Google; open for a new review, folded once one is saved. */
const CopyFromGoogleSteps = ({ isOpen }: { isOpen: boolean }) => (
  <details open={isOpen} className="rounded-lg border border-solid border-border bg-page px-3 py-2 text-caption">
    <summary className="cursor-pointer font-semibold text-ink">How to copy a review from Google</summary>
    <ol className="m-0 mt-2 flex list-decimal flex-col gap-1 pl-5 text-text">
      {GOOGLE_STEPS.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  </details>
);

type ReviewTextFieldsProps = {
  values: ReviewValues;
  /** Every website: whose Google business the review is of ("Review of"). */
  websites: ReviewWebsite[];
  errors: FieldErrors;
  /** The saved reviewer photo; null for none. */
  photo: Photo | null;
  onEdit: () => void;
};

/** "The review, word for word": everything copied from the review site, its link and the reviewer's photo. */
export const ReviewTextFields = ({ values, websites, photo, errors, onEdit }: ReviewTextFieldsProps) => {
  const id = useId();

  return (
    <FormGroup title="The review, word for word" where="Home, About and trek pages">
      <p className="m-0 rounded-lg bg-saffron-tint px-3 py-2 text-caption text-saffron-ink">
        Paste the text exactly as the trekker wrote it. Shortening a long review with “…” is fine; changing words is not.
      </p>
      <CopyFromGoogleSteps isOpen={!values.url} />
      <div className="grid gap-3 tablet:grid-cols-2">
        <SelectField
          name="businessSiteId"
          label="Review of"
          options={websites.map((website) => ({ value: website.id, label: website.businessName ? `${website.businessName} (${website.name})` : website.name }))}
          defaultValue={values.businessSiteId}
          hint="The website whose Google business was reviewed. Other websites showing it say “Review of …” with that business's name."
          error={errors.businessSiteId}
        />
        <SelectField name="source" label="Review site" options={REVIEW_SOURCES} defaultValue={values.source} error={errors.source} />
      </div>
      <div className="grid gap-3">
        <TextField
          name="url"
          label="Link to this review"
          defaultValue={values.url}
          placeholder="https://maps.app.goo.gl/…"
          maxLength={LIMIT.url}
          hint="Each review has its own link: on the review, ⋮ › Share review › Copy link. A link to the whole Google listing doesn't work here (that one goes in “Reviews on this website” above the list)."
          error={errors.url}
        />
      </div>
      <div className="grid gap-3 tablet:grid-cols-2">
        <TextField name="reviewerName" label="Reviewer’s name" defaultValue={values.reviewerName} maxLength={LIMIT.name} hint="Shown in bold above the review." error={errors.reviewerName} />
        <TextField
          name="reviewerCountry"
          label="Country"
          labelNote="(optional)"
          defaultValue={values.reviewerCountry}
          maxLength={LIMIT.country}
          hint="Only if the review says so (Google doesn't)."
          error={errors.reviewerCountry}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-caption font-semibold text-ink">
          Reviewer photo <span className="font-medium text-muted-foreground">(optional)</span>
        </span>
        <PersonPhotoField
          initial={photo}
          name={values.reviewerName || "Reviewer"}
          hint="Their profile photo from the review on Google. Without one, the website shows the first letter of their name."
          onEdit={onEdit}
        />
      </div>
      <div className="grid gap-3 tablet:grid-cols-2">
        <SelectField name="rating" label="Stars given" options={STAR_OPTIONS} defaultValue={String(values.rating)} hint="Count the filled stars above the text." error={errors.rating} />
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-date`} className={labelClass}>
            Date written
          </label>
          <input
            id={`${id}-date`}
            type="date"
            name="reviewedOn"
            defaultValue={values.reviewedOn}
            max={todayInNepal()}
            aria-invalid={errors.reviewedOn ? true : undefined}
            aria-describedby={`${id}-date-hint${errors.reviewedOn ? ` ${id}-date-error` : ""}`}
            className={cn(inputClass, "cursor-pointer")}
          />
          <span id={`${id}-date-hint`} className={hintClass}>
            Google shows “2 months ago”: pick a date about then. It only puts the newest reviews first and is never shown.
          </span>
          <FieldError id={`${id}-date-error`} message={errors.reviewedOn} />
        </div>
      </div>
      <TextField name="title" label="Title" labelNote="(optional)" defaultValue={values.title} maxLength={LIMIT.title} hint="Only Tripadvisor reviews have one." error={errors.title} />
      <TextField
        name="quote"
        label="Review text"
        multiline
        rows={7}
        defaultValue={values.quote}
        maxLength={LIMIT.quote}
        showCount
        hint="Tap “More” on Google first, so you copy the whole review."
        error={errors.quote}
      />
    </FormGroup>
  );
};
