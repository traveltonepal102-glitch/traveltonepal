"use client";

import { primaryButton } from "@/components/ui/buttonStyles";
import { formatUsd } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { travellersText } from "../groupSizes";
import { BOOKING_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";

/** A phone's bar at the bottom of the screen: the travellers and their total, and the way to the booking card. */
export const MobileBookingBar = () => {
  const { prices, chosenIndex, travellers, currency } = useBooking();
  const language = useLanguage();
  const words = BOOKING_WORDS[language].bar;
  const chosen = prices[chosenIndex];

  return (
    <section aria-label={words.label} className="sticky bottom-0 z-30 flex items-center justify-between gap-3 border-t border-solid border-line bg-snow px-(--gutter) py-3 shadow-[0_-8px_24px_-12px_rgba(23,36,30,0.3)] lg:hidden">
      <span className="flex flex-col text-eyebrow text-muted">
        {chosen ? words.total(travellersText(travellers, language)) : words.privateTrek}
        {chosen && <strong className="font-display text-[22px] leading-6.5 font-[640] text-ink">{formatUsd(chosen.priceUsd * travellers, language, currency)}</strong>}
      </span>
      <a href="#book" className={primaryButton}>
        {words.bookNow}
      </a>
    </section>
  );
};
