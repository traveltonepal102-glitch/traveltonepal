import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { buttonClass } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { CONTACT_SECTIONS } from "@/features/contact/sections";
import type { HomeTrekCard } from "@/features/home/types";
import { formatAltitude, formatDays, formatUsd } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

/** "7 days · Moderate · up to 4,500 m": what's known of the trek, in the page's language. */
const factsOf = ({ days, difficulty, maxAltitudeM }: HomeTrekCard, language: SiteLanguage) =>
  [days && formatDays(days, language), difficulty, maxAltitudeM && BLOG_BLOCK_WORDS[language].upTo(formatAltitude(maxAltitudeM, language))].filter(Boolean).join(" · ");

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
 * A trek not translated into the page's language links to its main language's page and says so.
 */
export const BlogTrekCard = async ({ trek, layout }: BlogTrekCardProps) => {
  const language = await currentLanguage();
  const style = LAYOUTS[layout];
  const facts = factsOf(trek, language);
  const words = BLOG_BLOCK_WORDS[language];

  return (
    <div className={`card overflow-hidden ${style.card}`}>
      <div className={`relative bg-line ${style.photo}`}>{trek.image && <SiteImage image={{ ...trek.image, alt: "" }} sizes={style.sizes} className="object-cover" />}</div>
      <div className="px-4.5 pt-4 pb-4.5">
        <p className={`eyebrow`}>{words.trekInGuide}</p>
        <p lang={trek.language === language ? undefined : trek.language} className="mt-0.5 text-[19px] leading-[1.35] font-bold text-night">
          {trek.name}
        </p>
        {trek.hasPage && <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="mt-1 inline-block" />}
        {facts && <p className="mt-0.5 text-fine text-muted">{facts}</p>}
        {trek.priceFromUsd !== null && (
          <p className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-fine text-muted">{words.from}</span>
            <span className="text-[26px] leading-none font-bold text-night">{formatUsd(trek.priceFromUsd, language, trek.currency)}</span>
            <span className="text-fine text-muted">{words.perPerson}</span>
          </p>
        )}
        <div className={`mt-3 flex gap-2 ${style.buttons}`}>
          {trek.hasPage && (
            <Link href={trek.href} className={buttonClass("primary")}>
              {words.viewAndBook}
            </Link>
          )}
          <Link href={`${routesOf(language).contact}#${CONTACT_SECTIONS.plan}`} className={buttonClass("outline")}>
            {words.enquiry}
          </Link>
        </div>
      </div>
    </div>
  );
};
