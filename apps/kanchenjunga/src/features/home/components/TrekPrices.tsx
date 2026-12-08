import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import Image from "next/image";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { BOOK_ANCHOR } from "../bookAnchor";
import type { HomePoint, HomeTrek } from "../types";
import { BOOKING_WORDS } from "../words/clientWords";
import { BookingCard } from "./BookingCard";

type TrekPricesProps = {
  pricing: HomeTrek["pricing"];
  /** What the price includes (the trek's "included" list): its titles, beside the card. */
  included: readonly HomePoint[];
  ratings?: readonly MonthRating[];
  trekName: string;
  days: number;
};

/**
 * Prices and dates on charcoal (design: the price band, the logo's K faint behind it): the heading and intro beside what
 * the price includes, then the booking panel as wide as the page, where the hero's "Check dates & prices" lands.
 */
export const TrekPrices = async ({ pricing, included, ratings, trekName, days }: TrekPricesProps) => {
  const words = (await localWords(BOOKING_WORDS)).prices;
  return (
    <section aria-labelledby="pricing-h" id="pricing" className="relative">
      <Image src="/brand/k-mark-white.svg" alt="" aria-hidden="true" width={605} height={855} unoptimized className="pointer-events-none absolute -top-24 -right-10 w-80 opacity-5 max-md:hidden" />
      <div className="relative flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="min-w-0 flex-[1_1_440px]">
          <SectionHeading id="pricing-h" eyebrow={words.eyebrow} title={pricing.heading} isOnDark>
            <p className="m-0 max-w-140 text-base leading-6.75">{pricing.intro || words.intro}</p>
          </SectionHeading>
        </div>
        {included.length > 0 && (
          <div className="min-w-0 flex-[0_1_560px]">
            <h3 className="font-body! text-[13px]! leading-4.5! font-semibold! tracking-[0.2em] text-white/75! uppercase">{words.inPrice}</h3>
            <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
              {included.map((point) => (
                <li key={point.title} className="inline-flex items-center gap-1.5 rounded-full border border-solid border-white/18 bg-white/6 py-1.5 pr-3.5 pl-2.5 text-sm leading-5 text-white">
                  <TrailIcon name="check" size={15} className="flex-none text-rhodo-light" />
                  {point.title}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div id={BOOK_ANCHOR} className="relative mt-8 scroll-mt-24">
        <BookingCard trekName={trekName} days={days} ratings={ratings} />
      </div>
    </section>
  );
};
