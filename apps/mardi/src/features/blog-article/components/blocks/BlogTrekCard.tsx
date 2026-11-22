import Link from "next/link";

import { buttonClass } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { CONTACT_SECTIONS } from "@/features/contact/sections";
import type { HomeTrekCard } from "@/features/home/types";
import { formatAltitude, formatDays, formatUsd } from "@/lib/format";
import { ROUTES } from "@/lib/routes";

/** "7 days · Moderate · up to 4,500 m": what's known of the trek. */
const factsOf = ({ days, difficulty, maxAltitudeM }: HomeTrekCard) => [days && formatDays(days), difficulty, maxAltitudeM && `up to ${formatAltitude(maxAltitudeM)}`].filter(Boolean).join(" · ");

const LAYOUTS = {
  /** In the sidebar: the photo over the words, the buttons one under the other. */
  side: { card: "shadow-[0_10px_30px_rgb(31_42_34/0.08)]", photo: "aspect-video", sizes: "340px", buttons: "flex-col" },
  /** In the reading text: the photo beside the words on wider screens. */
  inline: { card: "sm:grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]", photo: "aspect-video sm:aspect-auto sm:h-full", sizes: "(min-width: 640px) 360px, 100vw", buttons: "flex-wrap" },
} as const;

type BlogTrekCardProps = { trek: HomeTrekCard; layout: keyof typeof LAYOUTS };

/**
 * "The trek in this guide" (design: the sidebar's booking card): the trek's photo, name, facts and "From" price, the way
 * to its page and to ask about it. Beside the article for the blog's main trek, and in the text where the admin put one.
 */
export const BlogTrekCard = ({ trek, layout }: BlogTrekCardProps) => {
  const style = LAYOUTS[layout];
  const facts = factsOf(trek);

  return (
    <div className={`card overflow-hidden ${style.card}`}>
      <div className={`relative bg-line ${style.photo}`}>{trek.image && <SiteImage image={{ ...trek.image, alt: "" }} sizes={style.sizes} className="object-cover" />}</div>
      <div className="px-4.5 pt-4 pb-4.5">
        <p className={`eyebrow`}>The trek in this guide</p>
        <p className="mt-0.5 text-[19px] leading-[1.35] font-bold text-night">{trek.name}</p>
        {facts && <p className="mt-0.5 text-fine text-muted">{facts}</p>}
        {trek.priceFromUsd !== null && (
          <p className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-fine text-muted">From</span>
            <span className="text-[26px] leading-none font-bold text-night">{formatUsd(trek.priceFromUsd)}</span>
            <span className="text-fine text-muted">/ person</span>
          </p>
        )}
        <div className={`mt-3 flex gap-2 ${style.buttons}`}>
          {trek.hasPage && (
            <Link href={trek.href} className={buttonClass("primary")}>
              View trek and book
            </Link>
          )}
          <Link href={`${ROUTES.contact}#${CONTACT_SECTIONS.plan}`} className={buttonClass("outline")}>
            Make an enquiry
          </Link>
        </div>
      </div>
    </div>
  );
};
