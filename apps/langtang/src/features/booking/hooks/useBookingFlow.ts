"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { todayInNepal } from "@/features/home/startDate";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { bookingCost, maxPeopleOf } from "../bookingCost";
import { isStartDateValid } from "../bookingDates";
import { EMPTY_DETAILS, checkDetails, hasErrors } from "../bookingRequest";
import { pickTrek } from "../bookingRows";
import { BOOKING_WORDS } from "../bookingWords";
import type { BookingDetails, BookingTrek, DepositMethod, DetailsErrors } from "../types";

export type BookingStep = 1 | 2 | 3 | 4;

const clampPeople = (trek: BookingTrek, people: number) => Math.min(Math.max(1, Math.round(people) || 1), maxPeopleOf(trek));

/**
 * The booking steps' state: the trek, day and group a trek page's link may preset (`?trek=&group=&date=`, read in the
 * browser so the page stays prebuilt), the visitor's details and choices, and each step's checks. Nothing leaves the
 * browser until the visitor sends the request on WhatsApp or by email.
 */
export const useBookingFlow = (treks: readonly BookingTrek[]) => {
  const params = useSearchParams();
  const language = useLanguage();
  // Today in Nepal, from the browser (the page is built ahead).
  const [today] = useState(todayInNepal);
  const [trekSlug, setTrekSlug] = useState(() => pickTrek(treks, params.get("trek")).slug);
  const trek = pickTrek(treks, trekSlug);
  const [startDate, setStartDate] = useState(() => {
    const asked = params.get("date") ?? "";
    return isStartDateValid(asked, today) ? asked : "";
  });
  const [people, setPeople] = useState(() => clampPeople(trek, Number(params.get("group") ?? 2)));
  const [hasPorter, setHasPorter] = useState(false);
  const [details, setDetails] = useState<BookingDetails>(EMPTY_DETAILS);
  const [errors, setErrors] = useState<DetailsErrors>({});
  const [dateError, setDateError] = useState("");
  const [method, setMethod] = useState<DepositMethod>("card");
  const [hasAgreed, setHasAgreed] = useState(false);
  const [agreeError, setAgreeError] = useState(false);
  const [step, setStep] = useState<BookingStep>(1);

  const goTo = (next: BookingStep) => {
    setStep(next);
    // The steps replace each other in place: start each one at the top of the form.
    document.getElementById("booking-steps")?.scrollIntoView({ block: "start" });
  };

  return {
    language,
    today,
    trek,
    step,
    goTo,
    startDate,
    dateError,
    people,
    hasPorter,
    details,
    errors,
    method,
    hasAgreed,
    agreeError,
    cost: bookingCost(trek, people, hasPorter),
    chooseTrek: (slug: string) => {
      const next = pickTrek(treks, slug);
      setTrekSlug(next.slug);
      setPeople((current) => clampPeople(next, current));
    },
    chooseDate: (date: string) => {
      setStartDate(date);
      setDateError("");
    },
    changePeople: (by: number) => setPeople((current) => clampPeople(trek, current + by)),
    togglePorter: () => setHasPorter((current) => !current),
    editDetail: (field: keyof BookingDetails, value: string) => {
      setDetails((current) => ({ ...current, [field]: value }));
      // The field's message goes as soon as it is edited; the others stay until the next check.
      setErrors((current) => Object.fromEntries(Object.entries(current).filter(([key]) => key !== field)));
    },
    setMethod,
    toggleAgree: () => {
      setHasAgreed((current) => !current);
      setAgreeError(false);
    },
    /** Step 1 → 2: a start day within the year ahead is needed. */
    submitTrek: () => {
      if (!isStartDateValid(startDate, today)) return setDateError(BOOKING_WORDS[language].errors.startDate);
      goTo(2);
    },
    /** Step 2 → 3: the details' checks. */
    submitDetails: () => {
      const found = checkDetails(details, language);
      setErrors(found);
      if (!hasErrors(found)) goTo(3);
    },
    /** Step 3: sending needs the terms accepted; false keeps the link from opening. */
    confirmSend: () => {
      if (!hasAgreed) {
        setAgreeError(true);
        return false;
      }
      goTo(4);
      return true;
    },
  };
};

export type BookingFlow = ReturnType<typeof useBookingFlow>;
