"use client";

import Link from "next/link";

import { primaryButton } from "@/components/ui/buttonStyles";
import { formatPrice } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { enquiryHref } from "../enquiryLink";
import { travellersText } from "../groupSizes";
import { BOOKING_BAR_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";

/** The design's radio: a stone ring, a thick clay ring once chosen. */
const RADIO = "size-4.5 flex-none cursor-pointer appearance-none rounded-full border-[1.5px] border-solid border-stone bg-snow checked:border-[6px] checked:border-rust";

/**
 * The price card's middle (design: Main, "Price card"): the groups as radio rows with their price per person, the one
 * chosen on blush; then the chosen price and the total for that many travellers, and "Enquire about your dates" to the
 * Contact form with the trek, the travellers and the start date filled in.
 */
export const PriceTiers = ({ trekName }: { trekName: string }) => {
  const language = useLanguage();
  const words = BOOKING_BAR_WORDS[language];
  const { prices, chosenIndex, choose, currency, travellers, startDate } = useBooking();
  const chosen = prices[chosenIndex];
  if (!chosen) return null;
  const price = (amount: number) => formatPrice(amount, language, currency);

  return (
    <>
      <fieldset className="m-0 min-w-0 border-0 px-5.5 pt-4.5 pb-1.5">
        <legend className="sr-only">{words.groupSize}</legend>
        <p aria-hidden="true" className="flex justify-between pb-2 font-display text-xs leading-[1.4] font-semibold tracking-[0.18em] text-muted uppercase">
          <span>{words.groupSize}</span>
          <span>{words.perPerson}</span>
        </p>
        {prices.map((tier, index) => {
          const isChosen = index === chosenIndex;
          return (
            <label key={tier.label} className={`flex min-h-12.5 cursor-pointer items-center gap-3 rounded-sm border-0 border-b border-solid border-line-soft px-2.5 text-base ${isChosen ? "bg-tint font-bold" : "font-normal"}`}>
              <input type="radio" name="group-size" checked={isChosen} onChange={() => choose(index)} className={RADIO} />
              <span className="flex-1">{tier.label}</span>
              <span className="font-display text-[17px] leading-none font-semibold">{price(tier.priceUsd)}</span>
            </label>
          );
        })}
      </fieldset>
      <div aria-live="polite" className="mx-5.5 mt-2.5 flex flex-col gap-0.5 rounded-sm bg-paper px-4 py-3.5 text-[15px]">
        <p className="flex justify-between gap-3">
          <span>{chosen.label}</span>
          <strong>{words.each(price(chosen.priceUsd))}</strong>
        </p>
        <p className="flex justify-between gap-3 text-sm text-muted">
          <span>{words.total(travellersText(travellers, language))}</span>
          <span>{price(chosen.priceUsd * travellers)}</span>
        </p>
      </div>
      <div className="px-5.5 pt-4.5">
        <Link href={enquiryHref({ trekName, travellers, startDate, language })} className={`${primaryButton} w-full`}>
          {words.enquire}
        </Link>
      </div>
    </>
  );
};
