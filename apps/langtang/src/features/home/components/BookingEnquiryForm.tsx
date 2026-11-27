"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { useId, useState } from "react";
import type { FormEvent } from "react";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

import { MAX_REQUESTS_LENGTH, buildBookingMessage } from "../bookingMessage";
import { checkEnquiry, hasErrors } from "../enquiryForm";
import type { EnquiryErrors } from "../enquiryForm";
import { lastStartDate } from "../startDate";
import { useBooking } from "./BookingContext";
import { EnquirySent } from "./EnquirySent";

const LABEL = "flex flex-col gap-1.5 text-sm font-bold";
// 16px text: smaller makes iPhones zoom in when a field is tapped.
const FIELD = "min-h-12 rounded-sm border border-solid border-field bg-snow px-3 font-[inherit] text-base font-normal text-ink aria-invalid:border-2 aria-invalid:border-mahogany";
const ERROR = "text-[13px] font-medium text-mahogany";

/**
 * The enquiry form in the booking band (design: Home, "Trek enquiry"): name and email are checked here first, then the
 * message is written into WhatsApp (a new tab) or the email app. Nothing is stored on this website. The start day and
 * the group are the page's own, so the price card and the price list follow them.
 */
export const BookingEnquiryForm = ({ trekName, days }: { trekName: string; days: number }) => {
  const { prices, chosenIndex, choose, travellers, today, startDate, setStartDate } = useBooking();
  const id = useId();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState<{ name: string; message: string } | null>(null);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? "").trim();
    const found = checkEnquiry({ name: read("name"), email: read("email") });
    setErrors(found);
    if (hasErrors(found)) return;
    const groupSize = prices[chosenIndex]?.label ?? `${travellers}`;
    const message = buildBookingMessage({ trekName, days, groupSize, startDate, name: read("name"), email: read("email"), phone: read("phone"), requests: read("requests") });
    const isEmail = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email";
    if (isEmail) window.location.href = getEmailUrl({ subject: `Enquiry: ${trekName}`, body: message });
    else window.open(getWhatsAppUrl(message), "_blank", "noopener");
    setSent({ name: read("name"), message });
  };

  if (sent) return <EnquirySent name={sent.name} message={sent.message} onReset={() => setSent(null)} />;

  return (
    <form noValidate onSubmit={send} aria-label="Trek enquiry" className="grid flex-[1_1_440px] grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-3.5 rounded-lg bg-snow p-6.5 text-ink max-sm:p-5">
      <label className={LABEL}>
        Name *
        <input name="name" autoComplete="name" maxLength={80} aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? `${id}-name` : undefined} className={FIELD} />
        {errors.name && <span id={`${id}-name`} role="alert" className={ERROR}>{errors.name}</span>}
      </label>
      <label className={LABEL}>
        Email *
        <input name="email" type="email" autoComplete="email" maxLength={120} aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? `${id}-email` : undefined} className={FIELD} />
        {errors.email && <span id={`${id}-email`} role="alert" className={ERROR}>{errors.email}</span>}
      </label>
      <label className={LABEL}>
        Start date
        <input type="date" value={startDate} min={today || undefined} max={today ? lastStartDate(today) : undefined} onChange={(event) => setStartDate(event.target.value)} className={FIELD} />
      </label>
      {prices.length > 0 && (
        <label className={LABEL}>
          People
          <select value={chosenIndex} onChange={(event) => choose(Number(event.target.value))} className={FIELD}>
            {prices.map((price, index) => (
              <option key={price.label} value={index}>
                {price.label}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className={`${LABEL} col-span-full`}>
        <span>
          WhatsApp number <span className="font-normal text-muted">(optional)</span>
        </span>
        <input name="phone" type="tel" autoComplete="tel" maxLength={30} className={FIELD} />
      </label>
      <label className={`${LABEL} col-span-full`}>
        Anything we should know?
        <textarea name="requests" rows={3} maxLength={MAX_REQUESTS_LENGTH} placeholder="Fitness, a porter, a day hike…" className={`${FIELD} resize-y py-2.5`} />
      </label>
      <div className="actions col-span-full">
        <button type="submit" value="whatsapp" className={`${whatsAppButton} cursor-pointer border-0`}>
          <WhatsAppLogo />
          Send on WhatsApp
        </button>
        <button type="submit" value="email" className={`${outlineButton} cursor-pointer`}>
          <TrailIcon name="mail" />
          Send by email
        </button>
      </div>
      <p className="col-span-full flex items-center gap-1.5 text-[13px] text-muted">
        <TrailIcon name="lock" size={14} />
        Nothing is stored on this website: your message opens in WhatsApp or your email app.
      </p>
    </form>
  );
};
