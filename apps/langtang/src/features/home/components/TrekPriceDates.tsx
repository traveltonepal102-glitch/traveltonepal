import { SectionHeading } from "@/components/shared/SectionHeading";
import { getContactPage } from "@/features/contact/services/contactRepository";

import { priceFacts } from "../priceFacts";
import type { HomeTrek } from "../types";
import { GroupPriceList } from "./GroupPriceList";
import { PriceContactButtons } from "./PriceContactButtons";

type TrekPriceDatesProps = Pick<HomeTrek, "slug" | "name" | "days" | "pricing" | "months" | "facts">;

const DEFAULT_HEADING = "Start any day. The more of you, the less each pays.";
const DEFAULT_INTRO = "No fixed departures. Tell us when you would like to go and how many of you there are, and Sandip will confirm your guide and dates.";

/**
 * "Price and dates" on the night band (design: Home, updated 2026-11-27): the heading and the line under it (the trek
 * editor's pricing heading and intro, else the design's words), three tiles (best months, length, how fast we reply), the
 * WhatsApp and email buttons with the contact line; on the right the price per person by group size with "Book this trek".
 */
export const TrekPriceDates = async ({ slug, name, days, pricing, months, facts }: TrekPriceDatesProps) => {
  const { replyTimes } = await getContactPage();
  const tiles = priceFacts({
    days,
    startFinish: facts.find((fact) => fact.label === "Start and finish")?.value,
    ratings: months?.ratings,
    whatsAppReply: replyTimes.whatsApp,
  });

  return (
    <section aria-labelledby="pricing-h" id="pricing" className="flex flex-wrap items-start gap-10">
      <div className="flex min-w-0 flex-[1_1_500px] flex-col gap-5">
        <SectionHeading id="pricing-h" eyebrow="Price and dates" title={pricing.heading || DEFAULT_HEADING} isOnDark>
          <p>{pricing.intro || DEFAULT_INTRO}</p>
        </SectionHeading>
        {tiles.length > 0 && (
          <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5">
            {tiles.map((tile) => (
              <div key={tile.label} className="flex flex-col gap-1 rounded-md border border-solid border-night-line bg-night-raised px-4 py-3.5">
                <dt className="text-[13px] text-on-night-muted">{tile.label}</dt>
                <dd className="m-0 font-display text-[17px] leading-snug font-bold text-snow">{tile.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <PriceContactButtons trekName={name} />
      </div>
      {pricing.prices.length > 0 && <GroupPriceList trekSlug={slug} trekName={name} />}
    </section>
  );
};
