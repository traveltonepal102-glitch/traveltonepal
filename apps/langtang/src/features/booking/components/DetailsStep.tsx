import { useWords } from "@/lib/i18n/useWords";

import { BOOKING_PAGE_WORDS } from "../bookingPageWords";
import { DETAILS_LIMITS, hasErrors } from "../bookingRequest";
import { FIELD, FIELD_ERROR, FIELD_HINT, FIELD_LABEL, STEP_BACK, STEP_HEADING, STEP_NEXT } from "../fieldStyles";
import type { BookingFlow } from "../hooks/useBookingFlow";
import type { BookingDetails } from "../types";

const FIELDS: { key: Exclude<keyof BookingDetails, "notes">; type: string; autoComplete: string; hasHint?: boolean }[] = [
  { key: "name", type: "text", autoComplete: "name" },
  { key: "email", type: "email", autoComplete: "email" },
  { key: "phone", type: "tel", autoComplete: "tel", hasHint: true },
  { key: "country", type: "text", autoComplete: "country-name" },
];

/** Step 2 (design: Booking, "Your details"): the lead traveller, each field checked when the visitor continues. */
export const DetailsStep = ({ flow }: { flow: BookingFlow }) => {
  const { details, errors } = flow;
  const words = useWords(BOOKING_PAGE_WORDS);
  const errorId = (key: keyof BookingDetails) => `booking-${key}-error`;
  return (
    <>
      <h2 className={STEP_HEADING}>{words.details.heading}</h2>
      {hasErrors(errors) && (
        <p role="alert" className="rounded-md bg-fur px-4 py-3 text-[15px] font-bold text-mahogany">
          {words.details.fix}
        </p>
      )}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4">
        {FIELDS.map((field) => (
          <label key={field.key} className={FIELD_LABEL}>
            {words.details.labels[field.key]}
            <input
              type={field.type}
              autoComplete={field.autoComplete}
              value={details[field.key]}
              maxLength={DETAILS_LIMITS[field.key]}
              aria-invalid={errors[field.key] ? true : undefined}
              aria-describedby={errors[field.key] ? errorId(field.key) : undefined}
              onChange={(event) => flow.editDetail(field.key, event.target.value)}
              className={FIELD}
            />
            {errors[field.key] ? (
              <span id={errorId(field.key)} className={FIELD_ERROR}>
                {errors[field.key]}
              </span>
            ) : (
              field.hasHint && <span className={FIELD_HINT}>{words.details.phoneHint}</span>
            )}
          </label>
        ))}
        <label className={`${FIELD_LABEL} col-span-full`}>
          {words.details.notes}
          <textarea
            rows={3}
            value={details.notes}
            maxLength={DETAILS_LIMITS.notes}
            placeholder={words.details.notesPlaceholder}
            aria-invalid={errors.notes ? true : undefined}
            onChange={(event) => flow.editDetail("notes", event.target.value)}
            className={`${FIELD} resize-y py-3`}
          />
          {errors.notes && <span className={FIELD_ERROR}>{errors.notes}</span>}
        </label>
      </div>
      <p className="text-sm text-muted">{words.details.later}</p>
      <div className="flex flex-wrap justify-between gap-2.5">
        <button type="button" onClick={() => flow.goTo(1)} className={STEP_BACK}>
          {words.back}
        </button>
        <button type="button" onClick={flow.submitDetails} className={STEP_NEXT}>
          {words.details.next}
        </button>
      </div>
    </>
  );
};
