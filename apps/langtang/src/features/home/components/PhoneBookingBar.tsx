"use client";

import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { bookButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { useConsent } from "@/features/consent/useConsent";
import { formatUsdCode } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { bookingHref } from "../bookingLink";
import { buildBookingMessage } from "../bookingMessage";
import { travellersText } from "../groupSizes";
import { BOOKING_BAR_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";

type PhoneBookingBarProps = { trekSlug: string; trekName: string; days: number };

/**
 * A phone's bar at the bottom of the screen (design: Home, the phone booking bar, below 600px): the lowest price per
 * person, WhatsApp and "Book now". It comes once the cookie choice is made, so it never covers the cookie banner; the
 * space under the page keeps the footer's last line clear of it.
 */
export const PhoneBookingBar = ({ trekSlug, trekName, days }: PhoneBookingBarProps) => {
  const consent = useConsent();
  const language = useLanguage();
  const words = BOOKING_BAR_WORDS[language];
  const { prices, chosenIndex, travellers, startDate, currency } = useBooking();
  if (!consent || prices.length === 0) return null;
  const lowest = Math.min(...prices.map((price) => price.priceUsd));
  const message = buildBookingMessage({ trekName, days, groupSize: travellersText(travellers, language), startDate, language });

  return (
    <>
      <div aria-hidden="true" className="h-17 min-[600px]:hidden" />
      <section aria-label={words.barLabel} className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-0 border-t border-solid border-line bg-snow px-4 py-2.5 shadow-[0_-4px_16px_rgba(20,17,15,0.08)] min-[600px]:hidden print:hidden">
        <p className="flex flex-1 flex-col leading-[1.2]">
          <span className="text-xs text-muted">{words.fromPerPerson}</span>
          <strong className="font-display text-xl leading-[1.1] font-extrabold">{formatUsdCode(lowest, language, currency)}</strong>
        </p>
        <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" aria-label={words.bookOnWhatsApp} className="inline-flex size-12 flex-none items-center justify-center rounded-md bg-whatsapp text-ink hover:bg-whatsapp-deep">
          <WhatsAppLogo size={20} />
        </a>
        <Link href={bookingHref({ trekSlug, groupIndex: chosenIndex, startDate, language })} className={`${bookButton} min-h-12 flex-none px-4.5`}>
          {words.bookNow}
        </Link>
      </section>
    </>
  );
};
