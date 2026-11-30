"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { buildBookingMessage } from "../bookingMessage";
import { travellersText } from "../groupSizes";
import { BOOKING_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";

/** "Per WhatsApp buchen" and "Per E-Mail buchen": both start with the trek, the travellers and the day chosen on the page, in its language. */
export const BookingContactButtons = ({ trekName, days }: { trekName: string; days: number }) => {
  const { travellers, startDate } = useBooking();
  const language = useLanguage();
  const words = BOOKING_WORDS[language];
  const message = buildBookingMessage({ trekName, days, groupSize: travellersText(travellers, language), startDate, language });

  return (
    <>
      <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
        <WhatsAppLogo />
        {words.bookOnWhatsApp}
      </a>
      <a href={getEmailUrl({ subject: words.emailSubject(trekName), body: message })} rel="nofollow" className={outlineButton}>
        <TrailIcon name="mail" />
        {words.bookByEmail}
      </a>
    </>
  );
};
