import type { SiteImageSource } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";

import { BookingEnquiryForm } from "./BookingEnquiryForm";

type BookingBandProps = { trekName: string; days: number; photo?: SiteImageSource };

/**
 * "Book this trek" (design: Home, the last band): one of the trek's photos under a night veil, what happens when you
 * book, and the enquiry form beside it.
 */
export const BookingBand = ({ trekName, days, photo }: BookingBandProps) => (
  <section aria-labelledby="book-h" id="book" className="relative overflow-hidden bg-night py-[clamp(64px,9vw,112px)] text-snow">
    {photo && <SiteImage image={{ ...photo, alt: "" }} sizes="100vw" className="object-cover" />}
    <span aria-hidden="true" className="absolute inset-0 bg-night/86" />
    <div className="wrap relative flex flex-wrap items-center gap-12">
      <div className="flex flex-[1_1_400px] flex-col gap-4.5">
        <span className="eyebrow text-panda!">Book this trek</span>
        <h2 id="book-h" className="text-[clamp(34px,4.4vw,56px)] leading-[1.02]">
          Tell us your dates. We’ll do the rest.
        </h2>
        <p className="text-lead text-on-night">
          We confirm your guide, permit, transport and teahouses, and send a clear price for the {trekName}. You pay 20% to hold your date and the rest when you arrive in
          Kathmandu.
        </p>
      </div>
      <BookingEnquiryForm trekName={trekName} days={days} />
    </div>
  </section>
);
