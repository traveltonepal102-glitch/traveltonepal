import Link from "next/link";

import { ArrowLink } from "@/components/shared/ArrowLink";
import { SiteImage } from "@/components/ui/SiteImage";
import { formatPrice } from "@/lib/format";
import { ROUTES } from "@/lib/routes";

import { trekFacts } from "../trekFacts";
import type { HomeTrekCard } from "../types";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

/** "8 days · Moderate · from US$ 340": what the card says under the summary. */
const metaOf = (trek: HomeTrekCard) => [trekFacts({ ...trek, priceFromUsd: null }), trek.priceFromUsd !== null ? `from ${formatPrice(trek.priceFromUsd)}` : ""].filter(Boolean).join(" · ");

/**
 * "Other treks in the Langtang region" (design: Home, more Langtang): the website's other treks with a page (the main
 * trek first on a trek's own page), photo beside name, summary and facts, and "View all treks". Hidden while there are none.
 */
export const OtherTreks = ({ treks }: { treks: readonly HomeTrekCard[] }) => {
  const shown = treks.filter((trek) => trek.hasPage);
  if (shown.length === 0) return null;

  return (
    <section aria-labelledby="other-treks-h" id={SECTION_IDS.similar} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <TripHeading id="other-treks-h" eyebrow="More Langtang" title="Other treks in the Langtang region" />
        <ArrowLink href={ROUTES.treks}>View all treks</ArrowLink>
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-3.5 p-0 max-[799px]:grid-cols-1">
        {shown.map((trek) => (
          <li key={trek.slug} className="card group relative grid grid-cols-[150px_minmax(0,1fr)] overflow-hidden p-0! max-[599px]:grid-cols-1">
            <div className="relative min-h-37.5 bg-sand max-[599px]:aspect-video">{trek.image && <SiteImage image={trek.image} sizes="(min-width: 600px) 150px, 100vw" className="object-cover" />}</div>
            <div className="flex flex-col gap-1.5 p-4.5">
              <h3 className="text-[19px]! leading-[1.3]! font-bold!">
                {/* The link's ::after covers the card, so the whole card opens the trek. */}
                <Link href={trek.href} className="text-ink no-underline after:absolute after:inset-0 group-hover:text-rust">
                  {trek.name}
                </Link>
              </h3>
              {trek.summary && <p className="line-clamp-3 text-sm text-muted">{trek.summary}</p>}
              <p className="mt-1 text-[13px] leading-[1.4] font-medium text-glacier-deep">{metaOf(trek)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
