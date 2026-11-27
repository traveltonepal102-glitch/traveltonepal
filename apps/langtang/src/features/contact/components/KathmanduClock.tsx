"use client";

import { useSyncExternalStore } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";

const KATHMANDU_TIME = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const TICK_MS = 30_000;

/** The minute changes the time shown: checked every 30 seconds. */
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, TICK_MS);
  return () => clearInterval(timer);
};
const kathmanduNow = () => KATHMANDU_TIME.format(new Date());

/**
 * "Time in Kathmandu now" (design: Contact, top): the visitor's clock read in Nepal time. The page is built ahead, so
 * the server renders a dash and the browser fills in the real time once it runs.
 */
export const KathmanduClock = () => {
  const time = useSyncExternalStore(subscribe, kathmanduNow, () => null);

  return (
    <div className="flex flex-[0_1_340px] items-center gap-3.5 rounded-lg bg-night px-5 py-4.5 text-snow">
      <TrailIcon name="clock" size={36} className="text-panda" />
      <p className="flex flex-col">
        <span className="text-[13px] text-on-night-muted">Time in Kathmandu now</span>
        <time className="font-display text-[30px] leading-tight font-extrabold" suppressHydrationWarning>
          {time ?? "--:--"}
        </time>
        <span className="text-[13px] text-on-night-muted">Nepal time, UTC+5:45</span>
      </p>
    </div>
  );
};
