"use client";

import { useId } from "react";

import { useWords } from "@/lib/i18n/useWords";

import { BOOKING_WORDS } from "../words/bookingWords";

import { useBooking } from "./BookingContext";
import { LABEL } from "./contentStyles";

/**
 * "Start date" (design: V2Home booking card): a real date field from today (Nepal time, read in the browser as the page
 * is built ahead). The day picked goes into the WhatsApp message and the email.
 */
export const BookingStartDate = () => {
  const { today, startDate, setStartDate } = useBooking();
  const id = useId();
  const { startDate: label } = useWords(BOOKING_WORDS);

  return (
    <div className="mt-3.5">
      <label htmlFor={id} className={`${LABEL} block`}>
        {label}
      </label>
      {/* 16px text: smaller makes iPhones zoom in when the field is tapped. */}
      <input
        id={id}
        type="date"
        value={startDate}
        min={today || undefined}
        onChange={(event) => setStartDate(event.target.value)}
        className="mt-1.5 min-h-11.5 w-full rounded-[10px] border border-solid border-control bg-snow px-3 font-body text-base text-text focus-visible:border-forest focus-visible:shadow-[0_0_0_3px_rgba(75,98,70,.15)] focus-visible:outline-none"
      />
    </div>
  );
};
