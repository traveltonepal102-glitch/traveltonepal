"use client";

import Link from "next/link";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { BOOKING_PAGE_WORDS } from "../bookingPageWords";
import { bookingSubject, buildBookingRequest } from "../bookingRequest";
import { useBookingFlow } from "../hooks/useBookingFlow";
import type { BookingTrek } from "../types";
import { BookingStepper } from "./BookingStepper";
import { BookingSummary } from "./BookingSummary";
import { DetailsStep } from "./DetailsStep";
import { RequestReady } from "./RequestReady";
import { ReviewStep } from "./ReviewStep";
import { TrekStep } from "./TrekStep";

type BookingFlowProps = { treks: readonly BookingTrek[]; hasWhatsApp: boolean; hasEmail: boolean; founderName: string };

/**
 * The booking request (design: Booking): "Back to the trek", the title, the three steps with the current one in a white
 * card and the summary beside it; after sending, what happens next. The steps replace each other in the same card, which
 * screen readers hear as it changes.
 */
export const BookingFlow = ({ treks, hasWhatsApp, hasEmail, founderName }: BookingFlowProps) => {
  const flow = useBookingFlow(treks);
  const words = useWords(BOOKING_PAGE_WORDS);
  const { trek, step, language } = flow;
  const choices = { trek, startDate: flow.startDate, people: flow.people, hasPorter: flow.hasPorter, details: flow.details, method: flow.method };
  const send = { message: buildBookingRequest(choices, flow.cost, language), subject: bookingSubject(choices, language), hasWhatsApp, hasEmail };

  return (
    <div className="flex flex-col gap-6">
      <Link href={trek.href} className="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-bold text-muted no-underline hover:text-ink">
        <TrailIcon name="arrow" size={18} className="rotate-180" />
        {words.backToTrek}
      </Link>
      <h1 className="text-[clamp(32px,4vw,48px)]! leading-[1.05]!">{step === 4 ? words.readyTitle : words.title(trek.name)}</h1>
      {step < 4 && <BookingStepper step={step} />}
      <div id="booking-steps" className="flex scroll-mt-28 flex-wrap items-start gap-8">
        <section aria-live="polite" aria-label={words.stepRegion} className="flex min-w-0 flex-[999_1_560px] flex-col gap-5 rounded-lg border border-solid border-line bg-snow p-[clamp(20px,3vw,32px)]">
          {step === 1 && <TrekStep flow={flow} treks={treks} />}
          {step === 2 && <DetailsStep flow={flow} />}
          {step === 3 && <ReviewStep flow={flow} {...send} />}
          {step === 4 && <RequestReady flow={flow} founderName={founderName} {...send} />}
        </section>
        <BookingSummary trek={trek} startDate={flow.startDate} people={flow.people} cost={flow.cost} />
      </div>
    </div>
  );
};
