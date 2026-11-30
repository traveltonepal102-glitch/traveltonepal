"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { useState } from "react";
import type { FormEvent } from "react";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { MAX_REQUESTS_LENGTH, buildBookingMessage, formatStartDate } from "../bookingMessage";
import { travellersText } from "../groupSizes";
import { BOOKING_WORDS } from "../words/bookingWords";
import { useBooking } from "./BookingContext";

type BookingRequestFormProps = { trekName: string; days: number };

const LABEL = "flex flex-col gap-1.5 text-small font-bold text-night";
// 16px text: smaller makes iPhones zoom in when a field is tapped.
const FIELD = "min-h-11.5 w-full rounded-[10px] border border-solid border-control bg-snow px-3 text-base font-normal text-text focus-visible:border-forest";

/**
 * The fuller request: name, country and special requests on top of the group and day chosen on the page. It only writes
 * the first message, on WhatsApp or by email, in the page's language: nothing is stored on this website.
 */
export const BookingRequestForm = ({ trekName, days }: BookingRequestFormProps) => {
  const { travellers, startDate } = useBooking();
  const language = useLanguage();
  const words = BOOKING_WORDS[language].request;
  const [error, setError] = useState("");

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    if (name.length < 2) {
      setError(words.nameError);
      return;
    }
    setError("");
    const message = buildBookingMessage({
      trekName,
      days,
      groupSize: travellersText(travellers, language),
      startDate,
      name,
      country: String(fields.get("country") ?? ""),
      requests: String(fields.get("requests") ?? ""),
      language,
    });
    const isEmail = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email";
    window.location.href = isEmail ? getEmailUrl({ subject: words.emailSubject(trekName), body: message }) : getWhatsAppUrl(message);
  };

  return (
    <form noValidate onSubmit={send} className="flex flex-col gap-4">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        <label className={LABEL}>
          {words.name}
          <input name="name" autoComplete="name" maxLength={80} aria-invalid={error ? true : undefined} aria-describedby={error ? "request-error" : undefined} className={FIELD} />
          {error && (
            <span id="request-error" role="alert" className="font-normal text-error">
              {error}
            </span>
          )}
        </label>
        <label className={LABEL}>
          {words.country}
          <input name="country" autoComplete="country-name" maxLength={60} className={FIELD} />
        </label>
      </div>
      <label className={LABEL}>
        {words.requests}
        <textarea name="requests" rows={3} maxLength={MAX_REQUESTS_LENGTH} placeholder={words.placeholder} className={`${FIELD} py-3`} />
      </label>
      <p className="m-0 text-small text-muted">
        {words.summary(travellersText(travellers, language), startDate ? formatStartDate(startDate, language) : "")}
      </p>
      <div className="actions">
        <button type="submit" value="whatsapp" className={whatsAppButton}>
          <WhatsAppLogo />
          {words.sendWhatsApp}
        </button>
        <button type="submit" value="email" className={outlineButton}>
          <TrailIcon name="mail" />
          {words.sendEmail}
        </button>
      </div>
      <p className="m-0 flex items-center gap-1.5 text-fine text-muted">
        <TrailIcon name="lock" size={14} />
        {words.nothingStored}
      </p>
    </form>
  );
};
