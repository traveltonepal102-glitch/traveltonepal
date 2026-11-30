"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { buildBookingMessage } from "../bookingMessage";
import { travellersText } from "../groupSizes";
import { BOOKING_WORDS } from "../words/bookingWords";
import { useBooking } from "./BookingContext";

/**
 * "Book now" and "Make an enquiry" (design: V2Home booking card): WhatsApp (with its logo) and email, both starting
 * with the trek, the travellers and the day chosen on the card, in the page's language.
 */
export const BookingContactButtons = ({ trekName, days }: { trekName: string; days: number }) => {
  const { travellers, startDate } = useBooking();
  const language = useLanguage();
  const words = BOOKING_WORDS[language];
  const message = buildBookingMessage({ trekName, days, groupSize: travellersText(travellers, language), startDate, language });

  return (
    <div className="mt-4 flex flex-col gap-2">
      <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" className={primaryButton}>
        <WhatsAppLogo size={18} />
        {words.bookNow}
      </a>
      <a href={getEmailUrl({ subject: words.enquirySubject(trekName), body: message })} rel="nofollow" className={outlineButton}>
        {words.enquiry}
      </a>
    </div>
  );
};
