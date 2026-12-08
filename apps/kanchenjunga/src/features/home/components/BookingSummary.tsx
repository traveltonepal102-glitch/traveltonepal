"use client";

import { monthNames } from "@ttn/ui/lib/bestMonths";

import { formatUsd } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { BOOKING_WORDS } from "../words/clientWords";
import { BookingContactButtons } from "./BookingContactButtons";
import { useBooking } from "./BookingContext";

/**
 * Step 3 of the booking panel (design: the price band): the price per person for the group chosen, with the group and
 * the month, how much less it is than the smallest group's, and the ways to book. The price follows every choice above.
 */
export const BookingSummary = ({ trekName, days }: { trekName: string; days: number }) => {
  const { prices, chosenIndex, startDate, currency } = useBooking();
  const language = useLanguage();
  const words = BOOKING_WORDS[language];
  const chosen = prices[chosenIndex];
  const smallest = prices[0];
  const [year, month] = startDate.split("-").map(Number);
  const monthText = year && month ? `${monthNames(language)[month - 1]} ${year}` : "";
  const saving = chosen && smallest ? smallest.priceUsd - chosen.priceUsd : 0;

  return (
    <div className="flex h-full flex-col gap-4 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center md:max-lg:gap-x-10">
      <p className="m-0 flex items-center gap-2.5 text-lg leading-6 font-bold text-charcoal">
        <span aria-hidden="true" className="inline-flex size-7 flex-none items-center justify-center rounded-full bg-rhodo text-sm leading-none font-bold text-white">
          3
        </span>
        {words.prices.yourTrek}
      </p>
      {chosen && (
        <div aria-live="polite" className="flex flex-col gap-1">
          <p className="m-0 text-[15px] leading-5.5 text-muted">{words.summary(chosen.label, monthText)}</p>
          <p className="m-0 flex items-baseline gap-2">
            <strong className="text-[40px] leading-none font-bold text-charcoal">{formatUsd(chosen.priceUsd, language, currency)}</strong>
            <span className="text-[15px] text-muted">{words.prices.perPerson}</span>
          </p>
          {saving > 0 && smallest && (
            <p className="m-0 mt-1 self-start rounded-full bg-rhodo-tint px-3 py-1 text-[13px] leading-4.5 font-semibold text-rhodo-deep">
              {words.prices.saving(formatUsd(saving, language, currency), smallest.label)}
            </p>
          )}
        </div>
      )}
      <div className="mt-auto flex flex-col gap-2 pt-2 md:max-lg:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-1 md:max-lg:mt-0 md:max-lg:pt-0">
        <BookingContactButtons trekName={trekName} days={days} />
        <p className="m-0 mt-1 max-w-none text-center text-[13px] leading-4.5 text-muted">{words.nothingToPay}</p>
      </div>
    </div>
  );
};
