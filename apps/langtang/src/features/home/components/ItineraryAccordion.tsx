"use client";

import type { ReactNode } from "react";
import { useId, useState } from "react";

import { pillButton } from "@/components/ui/buttonStyles";

/** What a day's closed row shows (its text comes rendered from the server as its panel). */
export type AccordionDay = { number: number; title: string; line: string; altitude: string; isHighPoint: boolean };

type ItineraryAccordionProps = {
  /** The section's heading, beside "Open all days". */
  heading: ReactNode;
  /** The altitude profile and the trek editor's intro, between the heading and the days. */
  children: ReactNode;
  days: readonly AccordionDay[];
  panels: readonly ReactNode[];
};

/**
 * The days as rows that open in place (design: Home, itinerary): the number in a round badge (orange on the high point
 * day), the title, the day's line and its altitude; "Open all days" opens or closes every one. Every day's text is in
 * the page (only hidden while closed), so search engines read the whole plan. The first day and the high point start open.
 */
export const ItineraryAccordion = ({ heading, children, days, panels }: ItineraryAccordionProps) => {
  const id = useId();
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0, Math.max(0, days.findIndex((day) => day.isHighPoint))]));
  const isAllOpen = days.every((_, index) => open.has(index));
  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(index)) next.add(index);
      return next;
    });

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        {heading}
        <button type="button" onClick={() => setOpen(isAllOpen ? new Set() : new Set(days.map((_, index) => index)))} className={pillButton}>
          {isAllOpen ? "Close all days" : "Open all days"}
        </button>
      </div>
      {children}
      <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
        {days.map((day, index) => {
          const isOpen = open.has(index);
          const panelId = `${id}-day-${day.number}`;
          return (
            <li key={day.number} className="rounded-md border border-solid border-line bg-snow">
              <h3 className="m-0 text-base">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                  className="grid w-full cursor-pointer grid-cols-[44px_minmax(0,1fr)_32px] items-center gap-3 border-0 bg-transparent px-4.5 py-4 text-left font-[inherit] text-ink sm:grid-cols-[56px_minmax(0,1fr)_auto_36px] sm:gap-4"
                >
                  <span aria-hidden="true" className={`inline-flex size-11 items-center justify-center rounded-full font-display text-xl font-extrabold sm:size-12 ${day.isHighPoint ? "bg-panda text-ink" : "bg-night text-snow"}`}>
                    {day.number}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-display text-xl leading-[1.25] font-bold">{day.title}</span>
                    <span className="text-sm text-muted">
                      {day.line}
                      <span className="sm:hidden">
                        {" "}
                        · <strong className="text-ink">{day.altitude}</strong>
                      </span>
                    </span>
                  </span>
                  <span className={`rounded-full px-3 py-1 text-sm font-bold whitespace-nowrap max-sm:hidden ${day.isHighPoint ? "bg-panda text-ink" : "bg-mist text-glacier-deep"}`}>{day.altitude}</span>
                  <span aria-hidden="true" className={`inline-flex size-8 items-center justify-center rounded-full border border-solid border-line bg-paper text-lg leading-none font-bold transition-transform motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
              </h3>
              <div id={panelId} hidden={!isOpen} className="px-4.5 pb-5 [--text-measure:none] sm:pl-22.5">
                {panels[index]}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
