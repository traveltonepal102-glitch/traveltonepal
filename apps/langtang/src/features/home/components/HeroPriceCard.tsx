"use client";

import Link from "next/link";
import { useId } from "react";

import { primaryButton } from "@/components/ui/buttonStyles";
import { formatPrice } from "@/lib/format";

import { formatStartDate } from "../bookingMessage";
import { bookingHref } from "../bookingLink";
import { rangeText } from "../groupSizes";
import { monthWordFor } from "../monthRatingWords";
import { addDays, lastStartDate } from "../startDate";
import type { HomeTrek } from "../types";
import { useBooking } from "./BookingContext";

const PILL = "min-h-11 cursor-pointer rounded-full border-[1.5px] border-solid font-[inherit] text-sm font-bold";

/** Whether the trek's price covers the national park's permit, as its "Included" list says. */
const includesPermit = (trek: HomeTrek) => trek.inclusions.included.some((point) => /permit/i.test(`${point.title} ${point.text}`));

/**
 * The white card in the hero (design: "Price and start date"): the price per person for the group chosen, the group
 * sizes as pills, the start day (from today in Nepal to a year ahead), the trek's days and the month's rating, then
 * "Check my date" to the booking page with all three. The group and day are the page's: the price list follows them.
 */
export const HeroPriceCard = ({ trek }: { trek: HomeTrek }) => {
  const { prices, ranges, chosenIndex, choose, today, startDate, setStartDate } = useBooking();
  const id = useId();
  const chosen = prices[chosenIndex];
  if (!chosen) return null;
  const monthWord = monthWordFor(startDate, trek.months?.ratings);

  return (
    <form aria-label="Price and start date" onSubmit={(event) => event.preventDefault()} className="flex flex-[0_1_380px] flex-col gap-3.5 rounded-lg bg-snow p-6 text-ink shadow-card max-sm:p-5">
      <div className="flex items-baseline justify-between gap-2.5">
        <p className="flex flex-col">
          <span className="text-[13px] leading-4.5 text-muted">Per person, {chosen.label}</span>
          <strong className="font-display text-4xl leading-[1.05] font-extrabold">{formatPrice(chosen.priceUsd)}</strong>
        </p>
        {includesPermit(trek) && <span className="rounded-full bg-mist px-2.5 py-1 text-[13px] font-bold whitespace-nowrap text-glacier-deep">Permit included</span>}
      </div>
      {prices.length > 1 && (
        <div className="flex flex-col gap-1.5">
          <span id={`${id}-group`} className="text-[13px] font-bold">
            How many of you?
          </span>
          <div role="group" aria-labelledby={`${id}-group`} className="grid gap-1" style={{ gridTemplateColumns: `repeat(${Math.min(prices.length, 5)}, minmax(0, 1fr))` }}>
            {prices.map((price, index) => {
              const isChosen = index === chosenIndex;
              return (
                <button
                  key={price.label}
                  type="button"
                  aria-pressed={isChosen}
                  aria-label={price.label}
                  onClick={() => choose(index)}
                  className={`${PILL} ${isChosen ? "border-night bg-night text-snow" : "border-line bg-snow text-ink hover:border-ink"}`}
                >
                  {ranges[index] ? rangeText(ranges[index]) : price.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}
      <label className="flex flex-col gap-1.5 text-[13px] font-bold">
        Start date
        <input
          type="date"
          value={startDate}
          min={today || undefined}
          max={today ? lastStartDate(today) : undefined}
          onChange={(event) => setStartDate(event.target.value)}
          className="min-h-11.5 rounded-sm border border-solid border-field bg-snow px-3 font-[inherit] text-base font-normal text-ink"
        />
      </label>
      {/* Only the browser knows today: until then, the line keeps its height. */}
      <p className="min-h-5 text-sm leading-5 text-muted" aria-live="polite">
        {startDate && `${formatStartDate(startDate)} – ${formatStartDate(addDays(startDate, trek.days - 1))}${monthWord ? ` · ${monthWord}` : ""}`}
      </p>
      <Link href={bookingHref({ trekSlug: trek.slug, groupIndex: chosenIndex, startDate })} className={`${primaryButton} min-h-12.5`}>
        Check my date
      </Link>
    </form>
  );
};
