"use client";

import type { OfficeSchedule } from "@ttn/config/contact";
import { isOfficeOpen } from "@ttn/site-data/officeHours";
import { useSyncExternalStore } from "react";

import { useWords } from "@/lib/i18n/useWords";

import { CONTACT_WORDS } from "../contactWords";

const MINUTE_MS = 60_000;

/** Checks again every minute, so the pill changes at opening and closing time. */
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, MINUTE_MS);
  return () => clearInterval(timer);
};

/**
 * The office hours in a pill on the dark top (design: "Open now · every day 09:00–18:00"). The page is built ahead, so
 * "Open now" or "Closed now" is added in the browser, by Nepal time; before that only the hours show.
 */
export const OfficeStatus = ({ schedule, hours }: { schedule: OfficeSchedule; hours: string }) => {
  const words = useWords(CONTACT_WORDS).status;
  const isOpen = useSyncExternalStore(subscribe, () => isOfficeOpen(schedule, new Date()), () => null);

  return (
    <p className="mt-6.5 inline-flex max-w-full items-center gap-2.5 rounded-full bg-white/10 px-4 py-2.5 text-[15px] leading-5.5 font-semibold text-white">
      <span aria-hidden="true" className={`size-2.5 flex-none rounded-full ${isOpen ? "bg-on-charcoal-whatsapp ring-4 ring-on-charcoal-whatsapp/25" : "bg-on-charcoal-muted"}`} />
      {isOpen === null ? hours : `${isOpen ? words.open : words.closed} · ${hours}`}
    </p>
  );
};
