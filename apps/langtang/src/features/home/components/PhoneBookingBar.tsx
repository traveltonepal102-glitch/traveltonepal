"use client";

import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { primaryButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { useConsent } from "@/features/consent/useConsent";
import { formatPrice } from "@/lib/format";

import { bookingHref } from "../bookingLink";
import { buildBookingMessage } from "../bookingMessage";
import { travellersText } from "../groupSizes";
import { useBooking } from "./BookingContext";

type PhoneBookingBarProps = { trekSlug: string; trekName: string; days: number };

/**
 * A phone's bar at the bottom of the screen (design: Home, the phone booking bar): the price per person for the group
 * chosen, WhatsApp, and "Book this trek". It comes once the cookie choice is made, so it never covers the cookie banner;
 * the space under the page keeps the footer's last line clear of it.
 */
export const PhoneBookingBar = ({ trekSlug, trekName, days }: PhoneBookingBarProps) => {
  const consent = useConsent();
  const { prices, chosenIndex, travellers, startDate } = useBooking();
  const chosen = prices[chosenIndex];
  if (!consent || !chosen) return null;
  const message = buildBookingMessage({ trekName, days, groupSize: travellersText(travellers), startDate });

  return (
    <>
      <div aria-hidden="true" className="h-17 min-[700px]:hidden" />
      <section aria-label="Book this trek" className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2.5 border-0 border-t border-solid border-line bg-snow px-4 py-2.5 shadow-[0_-4px_16px_rgba(20,17,15,0.08)] min-[700px]:hidden print:hidden">
        <p className="flex flex-1 flex-col leading-tight">
          <span className="text-xs text-muted">Per person, {chosen.label}</span>
          <strong className="font-display text-xl font-extrabold">{formatPrice(chosen.priceUsd)}</strong>
        </p>
        <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" aria-label="Book on WhatsApp" className="inline-flex size-12 flex-none items-center justify-center rounded-md border-[1.5px] border-solid border-line text-ink hover:border-ink">
          <WhatsAppLogo size={22} />
        </a>
        <Link href={bookingHref({ trekSlug, groupIndex: chosenIndex, startDate })} className={`${primaryButton} flex-none px-4.5`}>
          Book this trek
        </Link>
      </section>
    </>
  );
};
