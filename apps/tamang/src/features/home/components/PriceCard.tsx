import Link from "next/link";

import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { primaryButton } from "@/components/ui/buttonStyles";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { formatDays, formatPrice } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { enquiryHref } from "../enquiryLink";
import type { HomeCompany, HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { PriceTiers } from "./PriceTiers";
import { PRICE_ID } from "./sectionIds";
import { TripPlannerCard } from "./TripPlannerCard";

/** The three small ways to write to us, side by side (design: 46px tall, smaller words and icons, so "WhatsApp" fits). */
const SMALL = "min-h-11.5! gap-1! px-1! text-sm! [&_svg]:size-4";

type PriceCardProps = { trek: HomeTrek; founder: HomeCompany["founder"] };

/**
 * The card beside the sections (design: Main, "Price card"): the slab head with the days and the lowest price per
 * person, the groups (PriceTiers, with the enquiry button), WhatsApp, Viber and email (each left out while blank in
 * Site settings) and "Private trips run on any date you choose."; then the trip planner. It stays in view on wide
 * screens, under the tabs bar; below 1100px it comes before the sections.
 */
export const PriceCard = async ({ trek, founder }: PriceCardProps) => {
  const [{ email, phoneDigits }, language] = await Promise.all([getSiteSettings(), currentLanguage()]);
  const words = TREK_PAGE_WORDS[language].price;
  const prices = trek.pricing.prices;
  const lowest = prices.length > 0 ? Math.min(...prices.map((price) => price.priceUsd)) : null;
  const days = trek.top.daysText || (trek.days > 0 ? formatDays(trek.days, language) : "");

  return (
    <aside id={PRICE_ID} aria-label={words.label} className="sticky top-19 flex max-w-95 min-w-0 flex-[1_1_380px] flex-col gap-3.5 self-start max-[1099px]:static max-[1099px]:order-first max-[1099px]:max-w-none">
      <div className="overflow-hidden rounded-md border border-solid border-line bg-snow shadow-card">
        <div className="slab flex flex-col gap-1 px-5.5 py-5 text-on-night">
          {days && <p className="eyebrow text-xs text-rose">{days}</p>}
          {lowest !== null && (
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-sm text-on-night-muted">{words.from}</span>
              <strong className="font-display text-[34px] leading-[1.1] font-semibold text-snow">{formatPrice(lowest, language, trek.currency)}</strong>
              <span className="text-sm text-on-night-muted">{words.perPerson}</span>
            </p>
          )}
        </div>
        {prices.length > 0 ? (
          <PriceTiers trekName={trek.name} />
        ) : (
          <div className="px-5.5 pt-4.5">
            <Link href={enquiryHref({ trekName: trek.name, travellers: 0, startDate: "", language })} className={`${primaryButton} w-full`}>
              {words.enquire}
            </Link>
          </div>
        )}
        <div className="flex flex-col gap-2.5 px-5.5 pt-2.5 pb-5.5">
          <div className="grid grid-cols-3 gap-2 empty:hidden">
            <WhatsAppLink phoneDigits={phoneDigits} message={words.whatsAppMessage(trek.name)} className={SMALL}>
              WhatsApp
            </WhatsAppLink>
            <ViberLink phoneDigits={phoneDigits} className={SMALL}>
              Viber
            </ViberLink>
            <EmailLink email={email} subject={words.emailSubject(trek.name)} className={SMALL}>
              Email
            </EmailLink>
          </div>
          <p className="text-center text-[13px] text-muted">{words.anyDate}</p>
        </div>
      </div>
      <TripPlannerCard founder={founder} />
    </aside>
  );
};
