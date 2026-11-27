import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";
import { Suspense } from "react";

import { outlineButton, primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { ROUTES } from "@/lib/routes";

import { getBookingPage } from "../services/bookingRepository";
import { BookingFlow } from "./BookingFlow";
import { BookingFlowSkeleton } from "./BookingFlowSkeleton";

/** With no trek to book or no way to send a request: say so, and offer the ways that are there. */
const NothingToBook = ({ hasWhatsApp, hasEmail }: { hasWhatsApp: boolean; hasEmail: boolean }) => (
  <section aria-labelledby="booking-empty-h" className="flex flex-col items-start gap-4 rounded-lg border border-solid border-line bg-snow p-[clamp(20px,3vw,32px)]">
    <h1 id="booking-empty-h" className="text-[clamp(32px,4vw,48px)]!">
      Book your trek with us
    </h1>
    <p className="max-w-[60ch] text-lead">Online booking isn’t open right now. Tell us your dates and group, and we will plan your trek with you.</p>
    <div className="actions">
      {hasWhatsApp && (
        <a href={getWhatsAppUrl("Hello! I would like to book a trek.")} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
          <WhatsAppLogo />
          Ask on WhatsApp
        </a>
      )}
      {hasEmail && (
        <a href={getEmailUrl({ subject: "Booking a trek" })} rel="nofollow" className={outlineButton}>
          <TrailIcon name="mail" />
          Email us
        </a>
      )}
      {!hasWhatsApp && !hasEmail && (
        <Link href={ROUTES.contact} className={primaryButton}>
          Contact us
        </Link>
      )}
    </div>
  </section>
);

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
