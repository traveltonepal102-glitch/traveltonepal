import { formatDays, formatUsd } from "@/lib/format";

import { portersFor, portersText } from "../bookingCost";
import { seasonNote, startDateLimits, tripDates } from "../bookingDates";
import { BOOKING_PAGE_WORDS } from "../bookingPageWords";
import { FIELD, FIELD_ERROR, FIELD_LABEL, STEP_HEADING, STEP_NEXT } from "../fieldStyles";
import type { BookingFlow } from "../hooks/useBookingFlow";
import type { BookingTrek } from "../types";
import { PeopleField } from "./PeopleField";

const CHOICE = "flex cursor-pointer items-start gap-3.5 rounded-md border-[1.5px] border-solid bg-paper p-4 has-checked:border-rust";

const fromPrice = (trek: BookingTrek) => (trek.prices.length ? Math.min(...trek.prices.map((price) => price.priceUsd)) : null);

type TrekStepProps = { flow: BookingFlow; treks: readonly BookingTrek[] };

/** Step 1 (design: Booking, "Your trek"): which trek (with more than one), the start day, how many people and a porter. */
export const TrekStep = ({ flow, treks }: TrekStepProps) => {
  const { trek, startDate, dateError, today, people, hasPorter, cost, language } = flow;
  const words = BOOKING_PAGE_WORDS[language].trek;
  const money = (amount: number) => formatUsd(amount, language, trek.currency);
  const { min, max } = startDateLimits(today);
  const note = seasonNote(trek.ratings, startDate, language);
  const porters = portersFor(people);

  return (
    <>
      <h2 className={STEP_HEADING}>{words.heading}</h2>
      {treks.length > 1 && (
        <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
          <legend className="pb-2 font-bold">{words.which}</legend>
          {treks.map((option) => {
            const from = fromPrice(option);
            return (
              <label key={option.slug} className={`${CHOICE} border-line`}>
                <input type="radio" name="booking-trek" checked={option.slug === trek.slug} onChange={() => flow.chooseTrek(option.slug)} className="mt-1 size-5 flex-none accent-rust" />
                <span className="flex flex-1 flex-col">
                  <strong>{option.name}</strong>
                  <span className="text-sm text-muted">
                    {formatDays(option.days, language)}
                    {from !== null && words.from(formatUsd(from, language, option.currency))}
                  </span>
                </span>
              </label>
            );
          })}
        </fieldset>
      )}

      <label className={`${FIELD_LABEL} text-base`}>
        {words.startDate}
        <input
          type="date"
          value={startDate}
          min={min}
          max={max}
          required
          aria-invalid={dateError ? true : undefined}
          aria-describedby="booking-date-note"
          onChange={(event) => flow.chooseDate(event.target.value)}
          className={`${FIELD} max-w-70`}
        />
        <span id="booking-date-note" className="flex flex-col text-sm font-medium">
          {dateError && (
            <span role="alert" className={FIELD_ERROR}>
              {dateError}
            </span>
          )}
          {startDate && !dateError && <span className="text-muted">{tripDates(startDate, trek.days, language)}</span>}
          {note && !dateError && <span className={note.isWarning ? "font-bold text-error" : "text-glacier-deep"}>{note.text}</span>}
          {!startDate && !dateError && <span className="text-muted">{words.anyDay}</span>}
        </span>
      </label>

      <PeopleField flow={flow} />

      {trek.porter && (
        <div className="flex flex-col gap-2.5">
          <span className="font-bold">{words.extras}</span>
          <label className={`${CHOICE} ${hasPorter ? "border-rust" : "border-line"}`}>
            <input type="checkbox" checked={hasPorter} onChange={flow.togglePorter} className="mt-0.5 size-5.5 flex-none accent-rust" />
            <span className="flex flex-1 flex-col">
              <strong>{words.addPorters(portersText(porters, language))}</strong>
              <span className="text-sm text-muted">
                {trek.porter.text} {words.porterNote}
              </span>
            </span>
            <strong>{hasPorter && cost ? money(cost.porterTotal) : `+ ${money(porters * trek.porter.priceUsd)}`}</strong>
          </label>
        </div>
      )}

      <div className="flex justify-end">
        <button type="button" onClick={flow.submitTrek} className={STEP_NEXT}>
          {words.next}
        </button>
      </div>
    </>
  );
};
