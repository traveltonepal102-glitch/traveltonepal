"use client";

import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { monthNames } from "@ttn/ui/lib/bestMonths";
import { useId } from "react";

import { useLanguage } from "@/lib/i18n/useLanguage";

import { isInMonth, startMonths } from "../startDate";
import { BOOKING_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";
import { StepLegend } from "./StepLegend";

/** A month's chip by how good it is (design: best in red, possible in red tint, not advised in grey). */
const CHIP: Record<MonthRating, string> = {
  best: "bg-rhodo text-white",
  possible: "bg-rhodo-tint text-rhodo-deep",
  avoid: "bg-snow text-muted",
};
const KEY: Record<MonthRating, string> = { best: "bg-rhodo", possible: "border border-solid border-rhodo-line bg-rhodo-tint", avoid: "border border-solid border-line bg-snow" };

/**
 * "Your start month" (design: the price band's month chips): the next twelve months coloured by the trek's best months,
 * a chip choosing its month (today in this month, else the 1st), then the exact day, which any chip only suggests. The
 * months appear once the browser knows today: the page is built ahead.
 */
export const StartMonthPicker = ({ ratings }: { ratings?: readonly MonthRating[] }) => {
  const { today, startDate, setStartDate } = useBooking();
  const language = useLanguage();
  const words = BOOKING_WORDS[language];
  const id = useId();
  const names = monthNames(language);
  const months = ratings ? startMonths(today) : [];

  return (
    <fieldset className="m-0 border-0 p-0">
      <StepLegend step={2} stepLabel={words.prices.step(2)}>
        {words.startMonth}
      </StepLegend>
      {months.length > 0 && ratings && (
        <>
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {months.map((month) => {
              const isChosen = isInMonth(startDate, month);
              const rating = ratings[month.month] ?? "possible";
              return (
                <button
                  key={month.date}
                  type="button"
                  aria-pressed={isChosen}
                  aria-label={`${names[month.month]} ${month.year}, ${words.ratings[rating]}`}
                  onClick={() => setStartDate(month.date)}
                  className={`min-h-11 cursor-pointer rounded-brand border-0 font-[inherit] text-sm leading-4 font-semibold ${CHIP[rating]} ${isChosen ? "outline-2 outline-offset-2 outline-charcoal outline-solid" : ""}`}
                >
                  {names[month.month]}
                  {(month.month === 0 || month === months[0]) && <span className="block text-[11px] font-normal opacity-85">{month.year}</span>}
                </button>
              );
            })}
          </div>
          <p className="m-0 mt-3 flex flex-wrap gap-4 text-[13px] leading-4 text-muted">
            {(["best", "possible", "avoid"] as const).map((rating) => (
              <span key={rating} className="flex items-center gap-1.5">
                <span aria-hidden="true" className={`size-3 rounded-[3px] ${KEY[rating]}`} />
                {words.ratings[rating]}
              </span>
            ))}
          </p>
        </>
      )}
      <label htmlFor={`${id}-date`} className="mt-3.5 block text-[15px] leading-5 font-semibold text-charcoal">
        {ratings ? words.exactDay : words.startDate}
      </label>
      <input
        id={`${id}-date`}
        type="date"
        value={startDate}
        min={today || undefined}
        onChange={(event) => setStartDate(event.target.value)}
        className="mt-1.5 min-h-11 w-full rounded-brand border-[1.5px] border-solid border-field bg-white px-3.5 font-[inherit] text-base text-charcoal"
      />
      <span className="mt-1.5 block text-[13px] leading-4.5 text-muted">{words.anyDay}</span>
    </fieldset>
  );
};
