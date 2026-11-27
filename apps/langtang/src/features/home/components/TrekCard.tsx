import Link from "next/link";

import { SiteImage } from "@/components/ui/SiteImage";
import { formatPrice } from "@/lib/format";

import { trekFacts } from "../trekFacts";
import type { HomeTrekCard } from "../types";

type TrekCardProps = {
  trek: HomeTrekCard;
  /** The heading level: an h3 under a section's h2 ("Other treks we guide"), an h2 on the Treks page. */
  headingLevel?: "h2" | "h3";
};

/**
 * A trek as a card (design: Home, "Other treks we guide"): its photo, days and difficulty, name, summary and the price
 * from per person. The whole card opens the trek.
 */
export const TrekCard = ({ trek, headingLevel: Heading = "h3" }: TrekCardProps) => (
  <li className="group relative flex flex-col overflow-hidden rounded-lg border border-solid border-line bg-snow shadow-card">
    <div className="relative aspect-16/10 bg-sand">{trek.image && <SiteImage image={trek.image} sizes="(min-width: 1240px) 380px, (min-width: 700px) 50vw, 100vw" className="object-cover" />}</div>
    <div className="flex flex-1 flex-col gap-2 px-5.5 pt-5 pb-6">
      <span className="eyebrow text-glacier-deep!">{trekFacts({ ...trek, priceFromUsd: null })}</span>
      <Heading className="m-0 text-[22px]! leading-[1.25]!">
        {/* The link's ::after covers the card, so the whole card opens the trek. */}
        <Link href={trek.href} className="font-display font-bold text-ink no-underline after:absolute after:inset-0 group-hover:text-rust">
          {trek.name}
        </Link>
      </Heading>
      {trek.summary && <p className="text-[15px] text-muted">{trek.summary}</p>}
      {trek.priceFromUsd !== null && (
        <p className="mt-auto pt-1 text-sm text-muted">
          From <strong className="font-display text-lg text-ink">{formatPrice(trek.priceFromUsd)}</strong> per person
        </p>
      )}
    </div>
  </li>
);
