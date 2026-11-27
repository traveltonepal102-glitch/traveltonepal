import Link from "next/link";

import { primaryButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import type { HomeTrekCard } from "@/features/home/types";
import { formatDays, formatUsd } from "@/lib/format";

/** "Ready to walk it?" under the list (design: Blog, trek call to action): the main trek on fur, with the way to its page. */
export const BlogTrekCallout = ({ trek }: { trek: HomeTrekCard }) => (
  <section aria-labelledby="blogs-trek-h" className="py-[clamp(48px,7vw,80px)]">
    <div className="wrap">
      <div className="flex flex-wrap items-center gap-x-10 gap-y-6 rounded-lg bg-fur p-[clamp(24px,4vw,40px)]">
        {trek.image && (
          <span className="relative block aspect-4/3 w-full flex-[0_1_300px] overflow-hidden rounded-md">
            <SiteImage image={trek.image} sizes="(min-width: 700px) 300px, 92vw" className="object-cover" />
          </span>
        )}
        <div className="flex flex-[1_1_360px] flex-col gap-3">
          <p className="eyebrow text-mahogany!">Ready to walk it?</p>
          <h2 id="blogs-trek-h">{trek.days ? `${trek.name} · ${formatDays(trek.days)}` : trek.name}</h2>
          <p className="text-[17px]">
            Private trek from one person, start any day.
            {trek.priceFromUsd !== null && ` From ${formatUsd(trek.priceFromUsd)} per person.`}
          </p>
          <Link href={trek.href} className={`${primaryButton} self-start`}>
            See the trek and prices
          </Link>
        </div>
      </div>
    </div>
  </section>
);
