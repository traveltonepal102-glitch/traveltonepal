"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

import { buildBookingMessage } from "../bookingMessage";
import { travellersText } from "../groupSizes";
import { useBooking } from "./BookingContext";

/**
 * "Book now" and "Make an enquiry" (design: V2Home booking card): WhatsApp (with its logo) and email, both starting
 * with the trek, the travellers and the day chosen on the card.
 */
export const BookingContactButtons = ({ trekName, days }: { trekName: string; days: number }) => {
  const { travellers, startDate } = useBooking();
  const message = buildBookingMessage({ trekName, days, groupSize: travellersText(travellers), startDate });

  return (
    <div className="mt-4 flex flex-col gap-2">
      <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" className={primaryButton}>
        <WhatsAppLogo size={18} />
        Book now
      </a>
      <a href={getEmailUrl({ subject: `Enquiry about the ${trekName}`, body: message })} rel="nofollow" className={outlineButton}>
        Make an enquiry
      </a>
    </div>
  );
};
