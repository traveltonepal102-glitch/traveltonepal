"use client";

import { getWhatsAppUrl } from "@ttn/config/contact";

import { whatsAppButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { buildBookingMessage } from "../bookingMessage";
import { travellersText } from "../groupSizes";
import { BOOKING_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";

type BookingWhatsAppButtonProps = { trekName: string; days: number; className?: string };

/** "Per WhatsApp buchen" outside the booking card (the menu at the top, a phone's bar): the same message, with the group and day chosen on the page. */
export const BookingWhatsAppButton = ({ trekName, days, className = "" }: BookingWhatsAppButtonProps) => {
  const { travellers, startDate } = useBooking();
  const language = useLanguage();
  const message = buildBookingMessage({ trekName, days, groupSize: travellersText(travellers, language), startDate, language });

  return (
    <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} whitespace-nowrap ${className}`}>
      <WhatsAppLogo />
      {BOOKING_WORDS[language].bookOnWhatsApp}
    </a>
  );
};
