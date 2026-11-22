import { formatDays, formatUsd } from "@/lib/format";

import { CARD, LABEL, SMALL } from "./contentStyles";
import { BookingContactButtons } from "./BookingContactButtons";
import { BookingGroupSizes } from "./BookingGroupSizes";
import { BookingHelp } from "./BookingHelp";
import type { BookingPhone } from "./BookingHelp";
import { BookingStartDate } from "./BookingStartDate";

type BookingCardProps = {
  trekName: string;
  days: number;
  /** The lowest group price per person; null while the trek has no prices. */
  fromPrice: number | null;
  /** The true lines under the buttons (bookingPromisesOf). */
  promises: readonly string[];
  /** The website's phone from Site settings, for "Call"; null when it is blank. */
  phone: BookingPhone | null;
};

/**
 * The booking card beside the trek's sections (design: V2Home BOOKING CARD), in view while the page scrolls past 1000px:
 * the lowest price per person, the group prices to choose from, the start day, "Book now" on WhatsApp and "Make an
 * enquiry" by email (both carry the group and the day chosen), what every booking has, and instant help.
 */
export const BookingCard = ({ trekName, days, fromPrice, promises, phone }: BookingCardProps) => (
  <aside id="book" aria-label={`Book the ${trekName}`} className="min-[1001px]:sticky min-[1001px]:top-4 min-[1001px]:col-start-2 min-[1001px]:row-start-1">
    <div className={`${CARD} p-5 shadow-[0_10px_30px_rgba(31,42,34,.10)]`}>
      {fromPrice !== null && (
        <>
          <p className={LABEL}>From</p>
          <p className="m-0 flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-[34px] leading-[1.1] font-bold text-night">{formatUsd(fromPrice)}</span>
            <span className={`text-muted ${SMALL}`}>
              / person ·{" "}
              <a href="#itinerary" className="text-muted hover:text-night">
                {formatDays(days)} trip
              </a>
            </span>
          </p>
        </>
      )}
      <BookingGroupSizes />
      <BookingStartDate />
      <BookingContactButtons trekName={trekName} days={days} />
      <ul className={`m-0 mt-4 flex list-none flex-col gap-1.5 p-0 ${SMALL}`}>
        {promises.map((promise) => (
          <li key={promise} className="flex gap-2">
            <span aria-hidden="true" className="text-forest">
              ✦
            </span>
            {promise}
          </li>
        ))}
      </ul>
      {phone && <BookingHelp trekName={trekName} phone={phone} />}
    </div>
  </aside>
);
