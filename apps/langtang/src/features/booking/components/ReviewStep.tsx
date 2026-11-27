import Link from "next/link";

import { formatStartDate } from "@/features/home/bookingMessage";
import { ROUTES } from "@/lib/routes";

import { DEPOSIT_SHARE, peopleText, portersText } from "../bookingCost";
import { STEP_BACK, STEP_HEADING } from "../fieldStyles";
import type { BookingFlow } from "../hooks/useBookingFlow";
import type { DepositMethod } from "../types";
import { SendRequestLinks } from "./SendRequestLinks";

const METHODS: { value: DepositMethod; title: string; text: string }[] = [
  { value: "card", title: "Card", text: "We tell you how to pay by card when we confirm your date." },
  { value: "bank", title: "Bank transfer", text: "We email our bank details. International bank fees are yours." },
];

type ReviewStepProps = { flow: BookingFlow; message: string; subject: string; hasWhatsApp: boolean; hasEmail: boolean };

/** Step 3 (design: Booking, "Review"): the choices with a way back to each, how to pay the deposit, the terms, and sending. */
export const ReviewStep = ({ flow, message, subject, hasWhatsApp, hasEmail }: ReviewStepProps) => {
  const { trek, startDate, people, cost, details, method } = flow;
  const rows = [
    { label: "Trek", value: trek.name, step: 1 as const },
    { label: "Start date", value: formatStartDate(startDate), step: 1 as const },
    { label: "People", value: `${peopleText(people)}${cost?.porters ? ` + ${portersText(cost.porters)}` : ""}`, step: 1 as const },
    { label: "Lead traveller", value: [details.name.trim(), details.email.trim()].join(" · "), step: 2 as const },
  ];
  return (
    <>
      <h2 className={STEP_HEADING}>Review and send your request</h2>
      <dl className="m-0 border-0 border-t border-solid border-line">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-0 border-b border-solid border-line py-3">
            <dt className="text-[15px] text-muted">{row.label}</dt>
            <dd className="m-0 flex items-center gap-3.5 font-bold [overflow-wrap:anywhere]">
              {row.value}
              <button type="button" onClick={() => flow.goTo(row.step)} aria-label={`Change ${row.label.toLowerCase()}`} className="min-h-9 cursor-pointer border-0 bg-transparent px-2.5 font-[inherit] text-sm font-bold text-glacier-deep underline">
                Change
              </button>
            </dd>
          </div>
        ))}
      </dl>
      {cost && (
        <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
          <legend className="pb-2 font-bold">How would you like to pay your {Math.round(DEPOSIT_SHARE * 100)}% deposit?</legend>
          {METHODS.map((option) => (
            <label key={option.value} className={`flex cursor-pointer items-center gap-3.5 rounded-md border-[1.5px] border-solid bg-paper px-4 py-3.5 ${option.value === method ? "border-rust" : "border-line"}`}>
              <input type="radio" name="booking-method" checked={option.value === method} onChange={() => flow.setMethod(option.value)} className="size-5 flex-none accent-rust" />
              <span className="flex flex-col">
                <strong>{option.title}</strong>
                <span className="text-sm text-muted">{option.text}</span>
              </span>
            </label>
          ))}
        </fieldset>
      )}
      <label className="flex items-start gap-3 text-[15px]">
        <input type="checkbox" checked={flow.hasAgreed} onChange={flow.toggleAgree} aria-invalid={flow.agreeError ? true : undefined} className="mt-0.5 size-5.5 flex-none accent-rust" />
        <span>
          I agree to the{" "}
          <Link href={ROUTES.terms} target="_blank" className="text-glacier-deep">
            booking terms
          </Link>
          , including free cancellation 72 hours or more before the start.
        </span>
      </label>
      {flow.agreeError && (
        <p role="alert" className="text-sm font-bold text-error">
          Please accept the booking terms to send your request.
        </p>
      )}
      <p className="text-sm text-muted">Nothing is paid on this website. Your request opens in WhatsApp or your email app, ready to send.</p>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button type="button" onClick={() => flow.goTo(2)} className={STEP_BACK}>
          Back
        </button>
        <SendRequestLinks message={message} subject={subject} hasWhatsApp={hasWhatsApp} hasEmail={hasEmail} onSend={flow.confirmSend} />
      </div>
    </>
  );
};
