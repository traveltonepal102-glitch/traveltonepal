"use client";

import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { useId } from "react";

import { formatUsd } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { BOOKING_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";
import { BookingSummary } from "./BookingSummary";
import { StartMonthPicker } from "./StartMonthPicker";
import { StepLegend } from "./StepLegend";

type BookingCardProps = {
  trekName: string;
  days: number;
  ratings?: readonly MonthRating[];
};

/**
 * The booking panel (design: the white panel in the price band), three steps side by side on a computer: the group
 * sizes as radio rows with their team and price, the start month and day, then the price per person with the ways to
 * book. The group picked sets the price here, in the menu and in the phone's bar; the group and the day go into the
 * WhatsApp message and the email. On a tablet the first two steps sit side by side above the third; on a phone they stack.
 */
export const BookingCard = ({ trekName, days, ratings }: BookingCardProps) => {
  const { prices, chosenIndex, choose, currency } = useBooking();
  const language = useLanguage();
  const words = BOOKING_WORDS[language];
  const id = useId();

  return (
    <div className="grid overflow-hidden rounded-lg bg-white text-charcoal shadow-[0_24px_60px_rgb(0_0_0/0.35)] md:grid-cols-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,0.85fr)]">
      {prices.length > 0 && (
        <div className="min-w-0 p-6 max-sm:p-4.5">
          <fieldset className="m-0 min-w-0 border-0 p-0">
            <StepLegend step={1} stepLabel={words.prices.step(1)}>
              {words.yourGroup}
            </StepLegend>
            <ul className="m-0 mt-4 flex list-none flex-col gap-1.5 p-0">
              {prices.map((price, index) => {
                const isChosen = index === chosenIndex;
                return (
                  <li key={price.label}>
                    <label
                      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-brand border-[1.5px] border-solid px-3.5 py-2 ${isChosen ? "border-rhodo bg-rhodo-tint" : "border-line hover:border-field"}`}
                    >
                      <input
                        type="radio"
                        name={`${id}-group`}
                        checked={isChosen}
                        onChange={() => choose(index)}
                        className="m-0 size-4.5 flex-none accent-rhodo"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] leading-5 font-bold">
                          {price.label}
                        </span>
                        {price.team && (
                          <span className="block text-[13px] leading-4.5 text-muted">
                            {price.team}
                          </span>
                        )}
                      </span>
                      <span className="text-base font-bold">
                        {formatUsd(price.priceUsd, language, currency)}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        </div>
      )}
      <div className="min-w-0 border-0 border-solid border-line p-6 max-md:border-t max-sm:p-4.5 md:border-l">
        <StartMonthPicker ratings={ratings} />
      </div>
      <div className="min-w-0 bg-snow p-6 max-sm:p-4.5 max-lg:md:col-span-2 lg:border-0 lg:border-l lg:border-solid lg:border-line">
        <BookingSummary trekName={trekName} days={days} />
      </div>
    </div>
  );
};
