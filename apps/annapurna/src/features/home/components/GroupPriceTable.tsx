"use client";

import { useId } from "react";

import { formatPrice } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import type { HomeGroupPrice } from "../types";
import { BOOKING_WORDS } from "../words/clientWords";

type GroupPriceTableProps = {
  prices: readonly HomeGroupPrice[];
  /** The chosen group: its row is selected. */
  chosenIndex: number;
  /** Picking a row chooses that group. */
  onChoose: (index: number) => void;
};

/**
 * "Price by group size" in the booking card: every group's price per person, always shown, as the one choice of
 * group size (real radio buttons: arrow keys move between them). The chosen group sets the card's price, the menu's
 * price and the group named in the WhatsApp and email messages.
 */
export const GroupPriceTable = ({ prices, chosenIndex, onChoose }: GroupPriceTableProps) => {
  const language = useLanguage();
  const words = BOOKING_WORDS[language].prices;
  const name = useId();
  const headingId = `${name}-h`;

  return (
    <fieldset aria-labelledby={headingId} className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
      <div className="flex items-baseline justify-between gap-3">
        <span id={headingId} className="text-sm leading-5 font-semibold text-ink">
          {words.title}
        </span>
        <span aria-hidden="true" className="text-eyebrow text-muted">
          {words.perPerson}
        </span>
      </div>
      <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
        {prices.map((price, index) => {
          const isChosen = index === chosenIndex;
          return (
            <li key={price.label}>
              <label
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-[10px] border border-solid px-3 text-[15px] transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus motion-reduce:transition-none ${
                  isChosen ? "border-azure bg-sky font-semibold text-navy" : "border-line bg-snow text-ink hover:border-azure/50"
                }`}
              >
                <input type="radio" name={name} checked={isChosen} onChange={() => onChoose(index)} className="sr-only" />
                {/* The radio's look: a ring, filled when chosen. */}
                <span aria-hidden="true" className={`grid size-4.5 flex-none place-items-center rounded-full border-2 border-solid ${isChosen ? "border-azure" : "border-field"}`}>
                  {isChosen && <span className="size-2 rounded-full bg-azure" />}
                </span>
                <span>{price.label}</span>
                <span aria-hidden="true" className="min-w-3 flex-1 translate-y-1 border-b-2 border-dotted border-line" />
                <span className="whitespace-nowrap">{formatPrice(price.price, price.currency, language)}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
};
