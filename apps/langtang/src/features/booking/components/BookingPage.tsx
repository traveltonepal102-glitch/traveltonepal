import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";
import { Suspense } from "react";

import { outlineButton, primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { BOOKING_PAGE_WORDS } from "../bookingPageWords";
import { getBookingPage } from "../services/bookingRepository";
import { BookingFlow } from "./BookingFlow";
import { BookingFlowSkeleton } from "./BookingFlowSkeleton";

/** With no trek to book or no way to send a request: say so, and offer the ways that are there. */
const NothingToBook = async ({ hasWhatsApp, hasEmail }: { hasWhatsApp: boolean; hasEmail: boolean }) => {
  const [{ empty: words }, routes] = await Promise.all([localWords(BOOKING_PAGE_WORDS), localRoutes()]);
  return (
    <section aria-labelledby="booking-empty-h" className="flex flex-col items-start gap-4 rounded-lg border border-solid border-line bg-snow p-[clamp(20px,3vw,32px)]">
      <h1 id="booking-empty-h" className="text-[clamp(32px,4vw,48px)]!">
        {words.title}
      </h1>
      <p className="max-w-[60ch] text-lead">{words.text}</p>
      <div className="actions">
        {hasWhatsApp && (
          <a href={getWhatsAppUrl(words.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
            <WhatsAppLogo />
            {words.askWhatsApp}
          </a>
        )}
        {hasEmail && (
          <a href={getEmailUrl({ subject: words.emailSubject })} rel="nofollow" className={outlineButton}>
            <TrailIcon name="mail" />
            {words.email}
          </a>
        )}
        {!hasWhatsApp && !hasEmail && (
          <Link href={routes.contact} className={primaryButton}>
            {words.contact}
          </Link>
        )}
      </div>
    </section>
  );
};

/**
 * The booking page (design: Booking): the steps for the website's treks with a page. It reads the link's choices in the
 * browser, so the page itself is prebuilt and shows the steps' outline until then.
 */
export const BookingPage = async () => {
  const { treks, hasWhatsApp, hasEmail, founderName } = await getBookingPage();
  const canSend = hasWhatsApp || hasEmail;
  return (
    <main id="main" className="wrap max-w-[1180px]! pt-7 pb-18">
      {treks.length > 0 && canSend ? (
        <Suspense fallback={<BookingFlowSkeleton />}>
          <BookingFlow treks={treks} hasWhatsApp={hasWhatsApp} hasEmail={hasEmail} founderName={founderName} />
        </Suspense>
      ) : (
        <NothingToBook hasWhatsApp={hasWhatsApp} hasEmail={hasEmail} />
      )}
    </main>
  );
};
