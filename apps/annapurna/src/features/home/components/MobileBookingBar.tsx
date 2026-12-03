"use client";

import { getWhatsAppUrl } from "@ttn/config/contact";

import { ctaButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { formatPrice } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { buildBookingMessage } from "../bookingMessage";
import { BOOKING_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";

type MobileBookingBarProps = { trekName: string; days: number };

/** A phone's bar at the bottom of the screen: the price per person for the group chosen, WhatsApp, and the way to the booking card. */
export const MobileBookingBar = ({ trekName, days }: MobileBookingBarProps) => {
  const language = useLanguage();
  const words = BOOKING_WORDS[language];
  const { prices, chosenIndex, startDate } = useBooking();
  const chosen = prices[chosenIndex];
  const message = buildBookingMessage({ trekName, days, groupSize: chosen?.label ?? "", startDate, language });

  return (
    <section aria-label={words.bar.label} className="sticky bottom-0 z-30 flex items-center justify-between gap-3 border-t border-solid border-line bg-snow px-(--gutter) py-2.5 shadow-[0_-8px_24px_-12px_rgba(21,35,63,0.3)] lg:hidden">
      <span className="flex flex-col text-eyebrow text-muted">
        {chosen ? words.menuPrice(chosen.label) : words.bar.privateTrek}
        {chosen && <strong className="font-display text-[20px] leading-6 font-bold text-ink">{formatPrice(chosen.price, chosen.currency, language)}</strong>}
      </span>
      <span className="flex gap-2">
        <a href={getWhatsAppUrl(message)} rel="nofollow" aria-label={words.bar.bookOnWhatsApp} className={`${whatsAppButton} min-h-11 w-12 px-0`}>
          <WhatsAppLogo />
        </a>
        <a href="#book" className={`${ctaButton} min-h-11 text-[15px]`}>
          {words.bar.chooseDate}
        </a>
      </span>
    </section>
  );
};
