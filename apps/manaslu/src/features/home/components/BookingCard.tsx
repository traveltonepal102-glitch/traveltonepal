"use client";

import { useId } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatUsd } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { MAX_TRAVELLERS, nextGroupTip, travellersText } from "../groupSizes";
import { BookingContactButtons } from "./BookingContactButtons";
import { BOOKING_WORDS } from "../words/clientWords";
import { useBooking } from "./BookingContext";

type BookingCardProps = { trekName: string; shortName: string; days: number };

const LABEL = "text-sm leading-5 font-semibold text-ink";
const FIELD = "min-h-12 w-full rounded-[10px] border border-solid border-field bg-snow px-3.5 text-ink";
const STEP = "size-11 cursor-pointer border-0 bg-transparent text-[22px] leading-none text-forest disabled:cursor-not-allowed disabled:opacity-40";
const MIN_TRAVELLERS = 1;

/** The sticky card: the start day and travellers set the price and the total; the message on WhatsApp or by email carries them. */
export const BookingCard = ({ trekName, shortName, days }: BookingCardProps) => {
  const { prices, ranges, travellers, setTravellers, chosenIndex, today, startDate, setStartDate, currency } = useBooking();
  const language = useLanguage();
  const words = BOOKING_WORDS[language];
  const id = useId();
  const chosen = prices[chosenIndex];
  const tip = nextGroupTip(ranges, prices, travellers);

  return (
    <div className="overflow-hidden rounded-2xl border border-solid border-line bg-snow shadow-raised">
      <div className="flex flex-col gap-0.5 bg-forest-deep px-5.5 pt-5 pb-4.5 text-snow">
        <h2 id="book-h" className="font-body! text-[15px]! leading-5! font-semibold text-on-forest-muted!">
          {words.title(shortName)}
        </h2>
        {chosen && (
          <span className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-[38px] leading-11 font-[640]">{formatUsd(chosen.priceUsd, language, currency)}</span>
            <span className="text-[15px] text-on-forest-muted">{words.perPerson(chosen.label)}</span>
          </span>
        )}
      </div>

      <div className="flex flex-col gap-4 px-5.5 pt-4.5 pb-5.5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-date`} className={LABEL}>
            {words.startDate}
          </label>
          <input id={`${id}-date`} type="date" value={startDate} min={today || undefined} onChange={(event) => setStartDate(event.target.value)} className={FIELD} />
          <span className="text-eyebrow text-muted">{words.anyDay}</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="flex flex-col">
            <span id={`${id}-travellers`} className={LABEL}>
              {words.travellers}
            </span>
            {chosen?.team && <span className="text-eyebrow text-muted">{chosen.team}</span>}
          </span>
          <span role="group" aria-labelledby={`${id}-travellers`} className="inline-flex flex-none items-center rounded-[10px] border border-solid border-field">
            <button type="button" aria-label={words.fewer} disabled={travellers <= MIN_TRAVELLERS} onClick={() => setTravellers(travellers - 1)} className={STEP}>
              −
            </button>
            <output aria-live="polite" className="min-w-8 text-center font-semibold text-ink">
              {travellers}
            </output>
            <button type="button" aria-label={words.more} disabled={travellers >= MAX_TRAVELLERS} onClick={() => setTravellers(travellers + 1)} className={STEP}>
              +
            </button>
          </span>
        </div>

        {tip && (
          <p className="flex gap-2 rounded-[10px] bg-saffron-tint px-3 py-2.5 text-sm leading-5 text-saffron-ink">
            <TrailIcon name="tag" size={16} className="mt-0.5" />
            {words.tip(tip.more, formatUsd(tip.priceUsd, language, currency))}
          </p>
        )}

        {chosen && (
          <dl className="flex flex-col gap-2 border-t border-solid border-line pt-3.5 text-[15px] leading-5.5">
            <div className="flex justify-between gap-3">
              <dt>{formatUsd(chosen.priceUsd, language, currency)} × {travellersText(travellers, language)}</dt>
              <dd className="text-ink">{formatUsd(chosen.priceUsd * travellers, language, currency)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-line pt-2.5">
              <dt className="font-semibold text-ink">{words.total}</dt>
              <dd className="font-display text-[26px] leading-7.5 font-[640] text-ink">{formatUsd(chosen.priceUsd * travellers, language, currency)}</dd>
            </div>
          </dl>
        )}

        <div className="flex flex-col gap-2 border-t border-solid border-line pt-4">
          <BookingContactButtons trekName={trekName} days={days} />
          <p className="text-center text-eyebrow text-muted">{words.nothingToPay}</p>
        </div>
      </div>
    </div>
  );
};
