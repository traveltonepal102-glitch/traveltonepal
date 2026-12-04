"use client";

import { useSyncExternalStore } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { CONTACT_WORDS } from "../contactWords";

/** "14:05": the 24-hour clock. */
const KATHMANDU_TIME = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const TICK_MS = 30_000;

/** The minute changes the time shown: checked every 30 seconds. */
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, TICK_MS);
  return () => clearInterval(timer);
};
const kathmanduNow = () => KATHMANDU_TIME.format(new Date());

/**
 * "Time in Kathmandu now" (in "Nepal is ahead of you"): the visitor's clock read in Nepal time. The page is built ahead,
 * so the server renders dashes and the browser fills in the real time once it runs.
 */
export const KathmanduClock = () => {
  const time = useSyncExternalStore(subscribe, kathmanduNow, () => null);
  const { clock } = useWords(CONTACT_WORDS);

  return (
    <p className="flex items-center gap-2.5 text-[15px] text-muted">
      <TrailIcon name="clock" size={20} className="flex-none text-rust" />
      {clock.now}
      <time className="font-display text-[22px] leading-none font-semibold text-ink" suppressHydrationWarning>
        {time ?? "--:--"}
      </time>
    </p>
  );
};
