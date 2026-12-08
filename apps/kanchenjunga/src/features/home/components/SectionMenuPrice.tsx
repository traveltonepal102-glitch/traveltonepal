"use client";

import { formatUsd } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { BOOKING_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";

/**
 * The price in the menu at the top and the phone's bar: the booking card's per-person price for the group chosen there
 * (it changes with it), so the page never shows two different prices. Nothing while the trek has no prices.
 */
export const SectionMenuPrice = ({ className = "" }: { className?: string }) => {
  const { prices, chosenIndex, currency } = useBooking();
  const language = useLanguage();
  const chosen = prices[chosenIndex];
  if (!chosen) return null;

  return (
    <span className={`flex flex-col text-[13px] leading-4.5 text-muted ${className}`}>
      {BOOKING_WORDS[language].menuPrice(chosen.label)}
      <strong className="text-xl leading-6 font-bold text-charcoal">{formatUsd(chosen.priceUsd, language, currency)}</strong>
    </span>
  );
};
