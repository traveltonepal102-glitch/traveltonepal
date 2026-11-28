"use client";

import Link from "next/link";

import { bookButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatUsdCode } from "@/lib/format";

import { bookingHref } from "../bookingLink";
import { useBooking } from "./BookingContext";
import { SECTION_IDS } from "./sectionIds";

/* The price card's two client parts (a "parts" file): the rest of the card is drawn on the server (PriceCard). */

/**
 * The price card's top (design: the sticky card): the price per person for the group chosen, "See cost inclusion", and
 * the groups as rows with dotted leaders; a row chosen sets the page's group (the booking link and the phone bar follow).
 */
export const PriceTiers = ({ hasInclusions }: { hasInclusions: boolean }) => {
  const { prices, chosenIndex, choose } = useBooking();
  const chosen = prices[chosenIndex];
  if (!chosen) return null;

  return (
    <>
      <p className="flex items-baseline justify-center gap-2" aria-live="polite">
        <strong className="font-display text-[40px] leading-none font-extrabold">{formatUsdCode(chosen.priceUsd)}</strong>
        <span className="text-base text-muted">/ person</span>
      </p>
      {hasInclusions && (
        <a href={`#${SECTION_IDS.inclusions}`} className="mt-3.5 flex items-center justify-center gap-1 text-[13px] leading-none font-bold tracking-[0.06em] text-glacier-deep uppercase no-underline">
          See cost inclusion
          <TrailIcon name="chevron" size={14} />
        </a>
      )}
      <div className="mt-3.5 rounded-[10px] bg-mist px-4 pt-3.5 pb-1.5">
        <p className="flex justify-between border-0 border-b border-solid border-[#c9dde9] pb-2.5 text-sm leading-[1.3] font-bold text-glacier-deep">
          <span>No. of people</span>
          <span>Price per person</span>
        </p>
        <ul className="m-0 list-none p-0">
          {prices.map((price, index) => {
            const weight = index === chosenIndex ? "font-bold" : "font-medium";
            return (
              <li key={price.label}>
                <button
                  type="button"
                  aria-pressed={index === chosenIndex}
                  aria-label={`${price.label}: ${formatUsdCode(price.priceUsd)} per person`}
                  onClick={() => choose(index)}
                  className="flex min-h-11 w-full cursor-pointer items-baseline gap-2 border-0 border-b border-solid border-[#d9e8f1] bg-transparent px-0 py-2.75 text-left font-[inherit] text-[15px] leading-[1.3] text-ink last:border-b-0"
                >
                  <span className={`whitespace-nowrap ${weight}`}>{price.shortLabel || price.label}</span>
                  <span aria-hidden="true" className="flex-1 -translate-y-1 border-0 border-b-2 border-dotted border-[#7fa7c2]" />
                  <span className={`whitespace-nowrap ${weight}`}>{formatUsdCode(price.priceUsd)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

/** "Book this trek" to the booking page with the group (and the day, once picked) already chosen. */
export const BookTrekLink = ({ trekSlug, trekName }: { trekSlug: string; trekName: string }) => {
  const { prices, chosenIndex, startDate } = useBooking();
  const chosen = prices[chosenIndex];
  return (
    <Link href={bookingHref({ trekSlug, groupIndex: chosenIndex, startDate })} aria-label={chosen ? `Book the ${trekName} for ${chosen.label}` : undefined} className={`${bookButton} mt-4 w-full`}>
      Book this trek
    </Link>
  );
};
