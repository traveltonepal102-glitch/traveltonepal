import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { SiteImage } from "@/components/ui/SiteImage";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeCompany, HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { PriceTiers } from "./PriceTiers";

/** The number fits on one line beside the app's name: smaller words, less padding. */
const DIRECT = "w-full px-3! text-sm! whitespace-nowrap";

type PriceCardProps = { trek: HomeTrek; founder: HomeCompany["founder"] };

/** "Kathmandu, Nepal" from the office address: its last two parts. */
const cityOf = (address: string) => address.split(",").map((part) => part.trim()).filter(Boolean).slice(-2).join(", ");

/**
 * The card beside the sections (design: the sticky price card): the price for the group chosen and the groups, the
 * founder to speak to, then email, WhatsApp and Viber with the number (each left out while blank in Site settings);
 * booking is "Book now" in the tabs bar (SectionTabs) and the phone bar. It stays in view on wide screens, under the tabs
 * bar; below 1100px it comes before the sections.
 */
export const PriceCard = async ({ trek, founder }: PriceCardProps) => {
  const [{ email, phoneDigits, phoneDisplay, officeAddress }, { price: words }] = await Promise.all([getSiteSettings(), localWords(TREK_PAGE_WORDS)]);
  const city = cityOf(officeAddress);
  const hasPrices = trek.pricing.prices.length > 0;

  return (
    <aside id="price" aria-label={words.label} className="sticky top-21 flex max-w-93 min-w-0 flex-[1_1_320px] flex-col self-start max-[1099px]:static max-[1099px]:order-first max-[1099px]:max-w-none">
      <div className="card p-6!">
        {hasPrices && <PriceTiers hasInclusions={trek.sections.includes("inclusions")} />}
        {founder && (
          <>
            <p className="mt-5 text-[11px] leading-[1.3] font-bold tracking-[0.14em] text-muted uppercase">{words.expert}</p>
            <div className="mt-2.5 flex items-center gap-3.5">
              {founder.photo && (
                <span className="relative size-13 flex-none overflow-hidden rounded-full bg-sand">
                  <SiteImage image={founder.photo} sizes="52px" className="object-cover" />
                </span>
              )}
              <div>
                <p className="text-[15px] leading-[1.3] font-bold">{founder.name.split(" ")[0]}</p>
                {city && <p className="text-[13px] text-muted">{city}</p>}
              </div>
            </div>
          </>
        )}
        <div className="mt-4 flex flex-col gap-2.5">
          <EmailLink email={email} subject={words.emailSubject(trek.name)} className="w-full">
            {words.inquireByEmail}
          </EmailLink>
          <WhatsAppLink phoneDigits={phoneDigits} message={words.whatsAppMessage(trek.name)} className={DIRECT}>
            WhatsApp {phoneDisplay}
          </WhatsAppLink>
          <ViberLink phoneDigits={phoneDigits} className={DIRECT}>
            Viber {phoneDisplay}
          </ViberLink>
        </div>
      </div>
    </aside>
  );
};
