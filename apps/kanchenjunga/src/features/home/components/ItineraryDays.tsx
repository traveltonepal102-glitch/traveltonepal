"use client";

import type { ReactNode } from "react";
import { useId, useState } from "react";

import { outlineButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { ITINERARY_WORDS } from "../words/clientWords";

/** What a day's row shows (its full text comes rendered from the server as its panel). */
export type ItineraryRow = {
  number: number;
  title: string;
  subtitle: string;
  duration?: string;
  altitude: string;
  isHighPoint: boolean;
};

type ItineraryDaysProps = {
  days: readonly ItineraryRow[];
  panels: readonly ReactNode[];
  /** The section's heading, beside "Expand all days"; the intro under them; the trek's facts beside the rows. */
  heading: ReactNode;
  intro: ReactNode;
  aside: ReactNode;
};

/** The round day number: charcoal while open, red for the high point. */
const dotClass = (isOpen: boolean, isHighPoint: boolean) =>
  isHighPoint
    ? "border-rhodo bg-rhodo text-white"
    : isOpen
      ? "border-charcoal bg-charcoal text-white"
      : "border-line bg-white text-charcoal";

/**
 * The day-by-day plan (design: Itinerary): a row per day with its number, title, time and altitude and an arrow that
 * opens its text; the first day starts open, "Expand all days" opens or closes them all. Every day's text is in the page
 * (only hidden while closed), so search engines read the whole plan.
 */
export const ItineraryDays = ({
  days,
  panels,
  heading,
  intro,
  aside,
}: ItineraryDaysProps) => {
  const words = ITINERARY_WORDS[useLanguage()];
  const id = useId();
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));
  const isAllOpen = open.size === days.length;
  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(index)) next.add(index);
      return next;
    });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <button
          type="button"
          onClick={() =>
            setOpen(
              isAllOpen ? new Set() : new Set(days.map((_, index) => index)),
            )
          }
          className={`${outlineButton} min-h-11 cursor-pointer border-charcoal font-[inherit] text-base text-charcoal`}
        >
          {isAllOpen ? words.closeAll : words.openAll}
        </button>
      </div>
      {intro}
      <div className="mt-2 flex flex-wrap items-start gap-8">
        <ol className="m-0 min-w-0 flex-[1_1_600px] list-none border-0 border-b border-solid border-line p-0">
          {days.map((day, index) => {
            const isOpen = open.has(index);
            const panelId = `${id}-day-${day.number}`;
            return (
              <li
                key={day.number}
                className="border-0 border-t border-solid border-line"
              >
                <h3 className="m-0 font-body! text-base! leading-normal!">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                    className="group flex w-full cursor-pointer min-h-12 items-center gap-3.5 border-0 bg-transparent py-2 text-left font-[inherit] text-charcoal max-sm:gap-3"
                  >
                    <span
                      className={`inline-flex size-8.5 flex-none items-center justify-center rounded-full border-[1.5px] border-solid text-[13px] font-bold ${dotClass(isOpen, day.isHighPoint)}`}
                    >
                      <span className="sr-only">{words.day(day.number)}: </span>
                      {day.number}
                    </span>
                    <span className="flex min-w-0 flex-1 items-baseline gap-2.5">
                      <span className="min-w-0 flex-[0_1_auto] text-[16px] leading-5.5 font-bold group-hover:text-rhodo">
                        {day.title}
                        {day.isHighPoint && (
                          <span className="sr-only"> ({words.highPoint})</span>
                        )}
                      </span>
                      {day.subtitle && (
                        <span className="min-w-0 flex-1 truncate text-sm leading-5 font-normal text-muted max-xl:hidden">
                          {day.subtitle}
                        </span>
                      )}
                    </span>
                    {day.duration && (
                      <span className="flex flex-none items-center gap-1.5 text-[13px] font-normal text-muted max-lg:hidden">
                        <TrailIcon name="clock" size={16} />
                        {day.duration}
                      </span>
                    )}
                    <span className="w-20 flex-none rounded-full bg-snow py-1 text-center text-[13px] font-semibold max-sm:w-auto max-sm:bg-transparent max-sm:px-0 max-sm:text-muted">
                      {day.altitude}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex size-8 flex-none items-center justify-center rounded-full border-[1.5px] border-solid transition-transform ${isOpen ? "rotate-180 border-rhodo bg-rhodo text-white" : "border-line bg-white text-charcoal group-hover:border-rhodo group-hover:text-rhodo"}`}
                    >
                      <TrailIcon name="chevron" size={14} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="pb-4 pl-12 max-sm:pl-0"
                >
                  {panels[index]}
                </div>
              </li>
            );
          })}
        </ol>
        {aside && (
          <div className="min-w-0 flex-[0_1_320px] max-lg:flex-[1_1_100%]">
            {aside}
          </div>
        )}
      </div>
    </div>
  );
};
