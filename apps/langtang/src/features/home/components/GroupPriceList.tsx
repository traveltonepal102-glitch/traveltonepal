"use client";

import Link from "next/link";

import { primaryButton } from "@/components/ui/buttonStyles";
import { formatPrice } from "@/lib/format";

import { bookingHref } from "../bookingLink";
import { useBooking } from "./BookingContext";

type GroupPriceListProps = { trekSlug: string; trekName: string };

/**
 * The price per person by group size (design: the white card in "Price and dates"): a radio row per group (the group
 * chosen here is the hero card's too), then on fur what the trek comes to for that group, and "Book this trek" to the
 * booking page with the group (and the start day picked in the hero) already chosen.
 */
export const GroupPriceList = ({ trekSlug, trekName }: GroupPriceListProps) => {
  const { prices, ranges, chosenIndex, choose, startDate } = useBooking();
  const chosen = prices[chosenIndex];
  if (!chosen) return null;
  const groupMin = ranges[chosenIndex]?.min ?? 1;

  return (
    <div className="flex flex-[1_1_420px] flex-col overflow-hidden rounded-lg bg-snow text-ink">
      <div className="flex items-baseline justify-between gap-3 px-6 pt-5.5 pb-1.5">
        <h3 className="text-[22px]">Price per person</h3>
        <span className="text-[13px] text-muted">US dollars</span>
      </div>
      <ul className="m-0 flex list-none flex-col gap-1 px-3 pt-1 pb-3">
        {prices.map((price, index) => {
          const isChosen = index === chosenIndex;
          return (
            <li key={price.label}>
              <button
                type="button"
                aria-pressed={isChosen}
                onClick={() => choose(index)}
                className={`flex w-full cursor-pointer items-center gap-3.5 rounded-md border-[1.5px] border-solid p-3.5 font-[inherit] text-ink ${isChosen ? "border-rust bg-paper" : "border-transparent bg-snow hover:bg-paper"}`}
              >
                <span aria-hidden="true" className={`size-5 flex-none rounded-full border-solid ${isChosen ? "border-6 border-rust bg-snow" : "border-2 border-field"}`} />
                <span className="flex-1 text-left font-bold">{price.label}</span>
                <span className="font-display text-xl font-extrabold">{formatPrice(price.priceUsd)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-auto flex flex-col gap-3 bg-fur px-6 py-5">
        <p className="text-[15px] leading-normal">
          For <strong>{chosen.label}</strong>: <strong>{formatPrice(chosen.priceUsd)}</strong>
          {groupMin > 1 ? (
            <>
              {" "}
              each; <strong>from {formatPrice(chosen.priceUsd * groupMin)}</strong> in all
            </>
          ) : (
            " in all"
          )}
        </p>
        <Link href={bookingHref({ trekSlug, groupIndex: chosenIndex, startDate })} aria-label={`Book the ${trekName} for ${chosen.label}`} className={`${primaryButton} min-h-13`}>
          Book this trek
        </Link>
        <p className="text-[13px] leading-[1.45] text-mahogany">A 20% deposit holds your date. Cancel 72 hours or more before you start for a full refund, minus bank fees.</p>
      </div>
    </div>
  );
};
