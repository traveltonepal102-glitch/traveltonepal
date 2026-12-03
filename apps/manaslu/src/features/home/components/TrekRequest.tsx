import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";

import { TREK_PAGE_WORDS } from "../words/trekPageWords";

import { BookingRequestForm } from "./BookingRequestForm";

/** The request form, with a heading of its own. */
export const TrekRequest = async ({ name, days }: { name: string; days: number }) => {
  const words = (await localWords(TREK_PAGE_WORDS)).request;
  return (
    <section aria-labelledby="booking-form-h" id="booking_form" className="flex flex-col gap-5 rounded-[14px] border border-solid border-line p-6 shadow-card">
      <SectionHeading id="booking-form-h" eyebrow={words.eyebrow} title={words.title(name)}>
        <p>{words.text}</p>
      </SectionHeading>
      <BookingRequestForm trekName={name} days={days} />
    </section>
  );
};
