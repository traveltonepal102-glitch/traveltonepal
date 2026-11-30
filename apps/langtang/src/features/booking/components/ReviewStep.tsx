import Link from "next/link";

import { routesOf } from "@/lib/routes";

import { peopleText, portersText } from "../bookingCost";
import { formatBookingDate } from "../bookingDates";
import { BOOKING_PAGE_WORDS } from "../bookingPageWords";
import { BOOKING_SEND_WORDS } from "../bookingSendWords";
import { depositShareText } from "../bookingRequest";
import { STEP_BACK, STEP_HEADING } from "../fieldStyles";
import type { BookingFlow } from "../hooks/useBookingFlow";
import type { DepositMethod } from "../types";
import { SendRequestLinks } from "./SendRequestLinks";

const METHODS: readonly DepositMethod[] = ["card", "bank"];

type ReviewStepProps = { flow: BookingFlow; message: string; subject: string; hasWhatsApp: boolean; hasEmail: boolean };

/** Step 3 (design: Booking, "Review"): the choices with a way back to each, how to pay the deposit, the terms, and sending. */
export const ReviewStep = ({ flow, message, subject, hasWhatsApp, hasEmail }: ReviewStepProps) => {
  const { trek, startDate, people, cost, details, method, language } = flow;
  const words = BOOKING_SEND_WORDS[language];
  const rows = [
    { label: words.rows.trek, value: trek.name, step: 1 as const },
    { label: words.rows.startDate, value: formatBookingDate(startDate, language), step: 1 as const },
    { label: words.rows.people, value: `${peopleText(people, language)}${cost?.porters ? ` + ${portersText(cost.porters, language)}` : ""}`, step: 1 as const },
    { label: words.rows.lead, value: [details.name.trim(), details.email.trim()].join(" · "), step: 2 as const },
  ];
  return (
    <>
      <h2 className={STEP_HEADING}>{words.heading}</h2>
      <dl className="m-0 border-0 border-t border-solid border-line">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-0 border-b border-solid border-line py-3">
            <dt className="text-[15px] text-muted">{row.label}</dt>
            <dd className="m-0 flex items-center gap-3.5 font-bold [overflow-wrap:anywhere]">
              {row.value}
              <button type="button" onClick={() => flow.goTo(row.step)} aria-label={words.changeLabel(row.label)} className="min-h-9 cursor-pointer border-0 bg-transparent px-2.5 font-[inherit] text-sm font-bold text-glacier-deep underline">
                {words.change}
              </button>
            </dd>
          </div>
        ))}
      </dl>
      {cost && (
        <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
          <legend className="pb-2 font-bold">{words.methodLegend(depositShareText(language))}</legend>
          {METHODS.map((option) => (
            <label key={option} className={`flex cursor-pointer items-center gap-3.5 rounded-md border-[1.5px] border-solid bg-paper px-4 py-3.5 ${option === method ? "border-rust" : "border-line"}`}>
              <input type="radio" name="booking-method" checked={option === method} onChange={() => flow.setMethod(option)} className="size-5 flex-none accent-rust" />
              <span className="flex flex-col">
                <strong>{words.methods[option].title}</strong>
                <span className="text-sm text-muted">{words.methods[option].text}</span>
              </span>
            </label>
          ))}
        </fieldset>
      )}
      <label className="flex items-start gap-3 text-[15px]">
        <input type="checkbox" checked={flow.hasAgreed} onChange={flow.toggleAgree} aria-invalid={flow.agreeError ? true : undefined} className="mt-0.5 size-5.5 flex-none accent-rust" />
        <span>
          {words.agree.before}
          <Link href={routesOf(language).terms} target="_blank" className="text-glacier-deep">
            {words.agree.terms}
          </Link>
          {words.agree.after}
        </span>
      </label>
      {flow.agreeError && (
        <p role="alert" className="text-sm font-bold text-error">
          {words.agreeError}
        </p>
      )}
      <p className="text-sm text-muted">{words.nothingPaid}</p>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button type="button" onClick={() => flow.goTo(2)} className={STEP_BACK}>
          {BOOKING_PAGE_WORDS[language].back}
        </button>
        <SendRequestLinks message={message} subject={subject} hasWhatsApp={hasWhatsApp} hasEmail={hasEmail} onSend={flow.confirmSend} />
      </div>
    </>
  );
};
