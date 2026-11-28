import Link from "next/link";

import { SiteImage } from "@/components/ui/SiteImage";
import type { HomeTrekCard } from "@/features/home/types";
import { formatAltitude, formatDays, formatUsd } from "@/lib/format";

/** "Moderate · up to 4,984 m · from $270 per person": what's known of the trek. */
const factsLine = ({ difficulty, maxAltitudeM, priceFromUsd }: HomeTrekCard) =>
  [difficulty, maxAltitudeM && `up to ${formatAltitude(maxAltitudeM)}`, priceFromUsd !== null && `from ${formatUsd(priceFromUsd)} per person`].filter(Boolean).join(" · ");

/**
 * "The trek in this guide" (design: Article, trek card): the guide's trek on night, linking to its page. A trek without
 * a page shows no link.
 */
export const GuideTrekCard = ({ trek }: { trek: HomeTrekCard }) => {
  const inner = (
    <>
      {trek.image && (
        <span className="relative block h-30 flex-[0_0_160px] overflow-hidden rounded-md max-sm:flex-auto">
          <SiteImage image={{ ...trek.image, alt: "" }} sizes="(min-width: 640px) 160px, 92vw" className="object-cover" />
        </span>
      )}
      <span className="flex flex-[1_1_260px] flex-col gap-1">
        <span className="eyebrow text-[12px]! text-panda!">The trek in this guide</span>
        <span className="font-display text-[22px] leading-tight font-bold">{trek.days ? `${trek.name} · ${formatDays(trek.days)}` : trek.name}</span>
        <span className="text-[15px] text-on-night-muted">{factsLine(trek)}</span>
      </span>
      {trek.hasPage && <span className="inline-flex min-h-12 items-center rounded-md bg-panda px-5 font-bold text-snow">See the trek</span>}
    </>
  );
  const box = "flex flex-wrap items-center gap-x-6 gap-y-4 rounded-lg bg-night p-4 text-snow no-underline";
  return trek.hasPage ? (
    <Link href={trek.href} className={`${box} hover:text-snow`}>
      {inner}
    </Link>
  ) : (
    <aside aria-label="The trek in this guide" className={box}>
      {inner}
    </aside>
  );
};
