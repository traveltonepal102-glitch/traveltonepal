import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { BOOKING_PAGE_WORDS } from "../bookingPageWords";
import type { BookingStep } from "../hooks/useBookingFlow";

/** The three steps (design: Booking, stepper): done ones ticked in panda orange, the current one on night, the next ones quiet. */
export const BookingStepper = ({ step }: { step: BookingStep }) => {
  const words = useWords(BOOKING_PAGE_WORDS);
  return (
    <ol aria-label={words.stepsLabel} className="m-0 grid list-none grid-cols-3 gap-2 p-0">
      {words.steps.map((label, index) => {
        const number = index + 1;
        const isDone = step > number;
        const isCurrent = step === number;
        return (
          <li key={label} aria-current={isCurrent ? "step" : undefined} className="flex flex-col gap-2">
            <span aria-hidden="true" className={`block h-1.5 rounded-full ${isDone || isCurrent ? "bg-panda" : "bg-line"}`} />
            <span className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={`flex size-8 flex-none items-center justify-center rounded-full font-display text-[15px] font-extrabold ${
                  isDone ? "bg-panda text-ink" : isCurrent ? "bg-night text-snow" : "border-[1.5px] border-solid border-line bg-snow text-muted"
                }`}
              >
                {isDone ? <TrailIcon name="check" size={16} className="stroke-3" /> : number}
              </span>
              <span className={`text-[15px] font-bold max-[599px]:sr-only ${isDone || isCurrent ? "text-ink" : "text-muted"}`}>{label}</span>
              {isDone && <span className="sr-only">{words.done}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
};
