"use client";

import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { useConsent } from "@/features/consent/useConsent";
import { formatPrice } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { buildBookingMessage } from "../bookingMessage";
import { enquiryHref } from "../enquiryLink";
import { travellersText } from "../groupSizes";
import { BOOKING_BAR_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";

type PhoneBookingBarProps = {
  trekName: string;
  days: number;
  /** WhatsApp only when Site settings has the number. */
  hasWhatsApp: boolean;
};

/**
 * A phone's bar at the bottom of the screen (design: Main, "Phone booking bar", below 600px): the lowest price per
 * person, WhatsApp (outlined, with its logo) and "Enquire" to the Contact form. It comes once the cookie choice is made,
 * so it never covers the cookie banner; the space under the page keeps the footer's last line clear of it.
 */
export const PhoneBookingBar = ({ trekName, days, hasWhatsApp }: PhoneBookingBarProps) => {
  const consent = useConsent();
  const language = useLanguage();
  const words = BOOKING_BAR_WORDS[language];
  const { prices, travellers, startDate, currency } = useBooking();
  if (!consent || prices.length === 0) return null;
  const lowest = Math.min(...prices.map((price) => price.priceUsd));
  const message = buildBookingMessage({ trekName, days, groupSize: travellersText(travellers, language), startDate, language });

  return (
    <>
      <div aria-hidden="true" className="h-17 min-[600px]:hidden" />
      <section aria-label={words.barLabel} className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2.5 border-0 border-t border-solid border-line bg-snow px-4 py-2.5 shadow-[0_-4px_16px_rgba(31,32,35,0.08)] min-[600px]:hidden print:hidden">
        <p className="flex flex-1 flex-col leading-[1.2]">
          <span className="text-xs text-muted">{words.fromPerPerson}</span>
          <strong className="font-display text-[19px] leading-[1.2] font-semibold">{formatPrice(lowest, language, currency)}</strong>
        </p>
        {hasWhatsApp && (
          <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" aria-label={words.whatsApp} className={`${outlineButton} min-h-12! w-12 flex-none px-0!`}>
            <WhatsAppLogo size={20} />
          </a>
        )}
        <Link href={enquiryHref({ trekName, travellers, startDate, language })} className={`${primaryButton} min-h-12! flex-none px-4.5!`}>
          {words.enquireShort}
        </Link>
      </section>
    </>
  );
};
