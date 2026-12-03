import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatDays, formatUsd } from "@/lib/format";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { tripDates } from "../bookingDates";
import { BOOKING_PAGE_WORDS } from "../bookingPageWords";
import { depositShareText } from "../bookingRequest";
import type { BookingCost, BookingTrek } from "../types";

type BookingSummaryProps = { trek: BookingTrek; startDate: string; people: number; cost: BookingCost | null };

/** "Your booking" beside the steps (design: Booking, summary): the trek, the days, the price lines, the total and the deposit. */
export const BookingSummary = ({ trek, startDate, people, cost }: BookingSummaryProps) => {
  const language = useLanguage();
  const words = BOOKING_PAGE_WORDS[language].summary;
  const money = (amount: number) => formatUsd(amount, language, trek.currency);
  const promises = [words.cancellation, ...(trek.included.length ? [words.included(trek.included.slice(0, 4).join(", "))] : []), words.nothingPaid];
  return (
    <aside aria-label={words.label} className="flex flex-[1_1_320px] flex-col gap-3.5 min-[900px]:sticky min-[900px]:top-24">
      <div className="overflow-hidden rounded-lg border border-solid border-line bg-snow">
        {trek.image && (
          <div className="relative h-35">
            <SiteImage image={trek.image} sizes="(min-width: 900px) 380px, 100vw" className="object-cover" />
          </div>
        )}
        <div className="flex flex-col gap-2.5 px-5 py-4.5">
          <span className="font-display text-[21px] leading-tight font-bold">
            {trek.name} · {formatDays(trek.days, language)}
          </span>
          <span className="text-sm text-muted">{startDate ? tripDates(startDate, trek.days, language) : words.pickDate}</span>
          {cost ? (
            <>
              <dl className="m-0 mt-1 text-[15px]">
                <div className="flex justify-between gap-3 border-0 border-t border-solid border-sand py-1.75">
                  <dt className="text-muted">
                    {money(cost.perPerson)} × {people}
                  </dt>
                  <dd className="m-0 font-bold">{money(cost.perPerson * people)}</dd>
                </div>
                {cost.porters > 0 && (
                  <div className="flex justify-between gap-3 border-0 border-t border-solid border-sand py-1.75">
                    <dt className="text-muted">
                      {words.porter} × {cost.porters}
                    </dt>
                    <dd className="m-0 font-bold">{money(cost.porterTotal)}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-3 border-0 border-t-[1.5px] border-solid border-ink pt-2.5">
                  <dt className="font-bold">{words.total}</dt>
                  <dd className="m-0 font-display text-[22px] font-extrabold">{money(cost.total)}</dd>
                </div>
              </dl>
              <div className="flex flex-col gap-0.5 rounded-md bg-fur px-3.5 py-3 text-sm">
                <span className="flex justify-between gap-3 font-bold">
                  <span>{words.deposit(depositShareText(language))}</span>
                  <span>{money(cost.deposit)}</span>
                </span>
                <span className="flex justify-between gap-3 text-mahogany">
                  <span>{words.balance}</span>
                  <span>{money(cost.balance)}</span>
                </span>
              </div>
            </>
          ) : (
            <p className="text-[15px] text-muted">{words.noPrice}</p>
          )}
        </div>
      </div>
      <ul className="m-0 flex list-none flex-col gap-2 rounded-lg bg-mist px-5 py-4 text-sm text-night">
        {promises.map((promise) => (
          <li key={promise} className="flex gap-2.5">
            <TrailIcon name="check" size={18} className="mt-0.5 text-glacier-deep" />
            {promise}
          </li>
        ))}
      </ul>
    </aside>
  );
};
