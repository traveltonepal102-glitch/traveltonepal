import { cn } from "@ttn/ui/lib/utils";

import { FieldError } from "@/components/ui/FieldError";
import type { MonthRating } from "@/lib/supabase/database.types";

import { MONTH_NAMES, MONTH_RATING_LABELS, MONTH_RATINGS } from "../../constants";

const RATING_CLASSES: Record<MonthRating, string> = {
  best: "bg-month-best text-white",
  possible: "bg-month-possible text-navy",
  avoid: "bg-month-avoid text-muted-foreground",
};

type MonthRatingStripProps = {
  ratings: readonly MonthRating[];
  /** A click on a month (the caller moves it to the next rating). */
  onCycle: (month: number) => void;
  /** The hidden inputs' name: one per month, Jan–Dec. */
  name: string;
  errorId: string;
  error?: string;
};

/** The 12 months as buttons coloured by their rating, the legend under them (region and trek editors). */
export const MonthRatingStrip = ({ ratings, onCycle, name, errorId, error }: MonthRatingStripProps) => (
  <>
    <div className="grid grid-cols-6 gap-1.5 tablet:grid-cols-12">
      {ratings.map((rating, month) => (
        <button
          key={MONTH_NAMES[month]}
          type="button"
          onClick={() => onCycle(month)}
          aria-label={`${MONTH_NAMES[month]}: ${MONTH_RATING_LABELS[rating]}. Click to change.`}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "m-0 flex cursor-pointer flex-col items-center gap-0.5 rounded-md border-0 py-3 font-sans font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            RATING_CLASSES[rating],
          )}
        >
          <span className="text-body-sm">{MONTH_NAMES[month]}</span>
          <span className="text-[11px] font-semibold">{MONTH_RATING_LABELS[rating]}</span>
        </button>
      ))}
    </div>
    {ratings.map((rating, month) => (
      <input key={MONTH_NAMES[month]} type="hidden" name={name} value={rating} />
    ))}
    <div className="flex flex-wrap gap-3.5 text-xs text-muted-foreground">
      {MONTH_RATINGS.map((rating) => (
        <span key={rating} className="inline-flex items-center gap-1.5">
          <span className={cn("size-3 rounded-[3px]", RATING_CLASSES[rating])} />
          {MONTH_RATING_LABELS[rating]}
        </span>
      ))}
    </div>
    <FieldError id={errorId} message={error} />
  </>
);
