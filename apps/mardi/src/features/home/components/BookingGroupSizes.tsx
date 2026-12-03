"use client";

import { useId } from "react";

import { formatUsd } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { BOOKING_WORDS } from "../words/bookingWords";

import { useBooking } from "./BookingContext";
import { LABEL, XS } from "./contentStyles";

/**
 * "Price per person by group size" (design: V2Home booking card): the group prices as a bordered list of real radio
 * buttons (the arrow keys move between them), the chosen row on green, and the team that comes with that group. The
 * group chosen goes into the WhatsApp message and the email.
 */
export const BookingGroupSizes = () => {
  const { prices, currency, chosenIndex, choose } = useBooking();
  const language = useLanguage();
  const words = BOOKING_WORDS[language].groups;
  const id = useId();
  const chosen = prices[chosenIndex];
  if (prices.length < 2) return null;

  return (
    <fieldset className="m-0 mt-4 min-w-0 border-0 p-0">
      <legend className={`${LABEL} p-0`}>{words.legend}</legend>
      <div className="mt-2 overflow-hidden rounded-[10px] border border-solid border-rule">
        {prices.map((price, index) => {
          const isChosen = index === chosenIndex;
          return (
            <label
              key={price.label}
              className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-[15px] leading-5.5 has-focus-visible:-outline-offset-2 has-focus-visible:outline-2 has-focus-visible:outline-forest ${index > 0 ? "border-0 border-t border-solid border-rule-soft" : ""} ${isChosen ? "bg-tint" : "bg-snow"}`}
            >
              <input type="radio" name={`${id}-group`} checked={isChosen} onChange={() => choose(index)} className="sr-only" />
              <span className="flex items-center gap-2.5">
                <span aria-hidden="true" className={`size-4 flex-none rounded-full border-2 border-solid shadow-[inset_0_0_0_3px_var(--color-snow)] ${isChosen ? "border-forest bg-forest" : "border-label bg-snow"}`} />
                {price.label}
              </span>
              <strong className="font-bold text-night">
                {formatUsd(price.priceUsd, language, currency)}
                <span className="sr-only">{words.perPerson}</span>
              </strong>
            </label>
          );
        })}
      </div>
      {chosen?.team && <p className={`m-0 mt-1.5 text-muted ${XS}`}>{chosen.team}</p>}
    </fieldset>
  );
};
