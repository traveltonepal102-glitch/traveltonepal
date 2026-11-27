import { formatUsd } from "@/lib/format";

import { maxPeopleOf, nextPriceHint } from "../bookingCost";
import type { BookingFlow } from "../hooks/useBookingFlow";

const STEP_BUTTON = "size-12 cursor-pointer rounded-full border-0 bg-transparent font-[inherit] text-[22px] font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40";

/** "How many people?": a counter, the group's price per person and, at the top of a group, what the next size pays. */
export const PeopleField = ({ flow }: { flow: BookingFlow }) => {
  const { trek, people, cost, changePeople } = flow;
  const hint = nextPriceHint(trek, people);
  return (
    <div className="flex flex-col gap-2">
      <span id="booking-people" className="font-bold">
        How many people?
      </span>
      <div className="flex flex-wrap items-center gap-4">
        <div role="group" aria-labelledby="booking-people" className="inline-flex items-center rounded-full border-[1.5px] border-solid border-line bg-paper">
          <button type="button" aria-label="One person fewer" disabled={people <= 1} onClick={() => changePeople(-1)} className={STEP_BUTTON}>
            −
          </button>
          <output aria-live="polite" className="min-w-10 text-center font-display text-[22px] font-extrabold">
            {people}
          </output>
          <button type="button" aria-label="One person more" disabled={people >= maxPeopleOf(trek)} onClick={() => changePeople(1)} className={STEP_BUTTON}>
            +
          </button>
        </div>
        {cost && (
          <span className="text-[15px] text-muted">
            <strong className="text-ink">{formatUsd(cost.perPerson)}</strong> per person for {cost.groupLabel}
          </span>
        )}
      </div>
      {hint && <span className="self-start rounded-full bg-mist px-3 py-1.5 text-sm font-bold text-glacier-deep">{hint}</span>}
      {people >= maxPeopleOf(trek) && <span className="text-sm text-muted">A bigger group? Tell us in your message and we will plan it with you.</span>}
    </div>
  );
};
