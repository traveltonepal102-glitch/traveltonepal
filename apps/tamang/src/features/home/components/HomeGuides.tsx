import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeGuide } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { TripHeading } from "./TripHeading";
import { CARD_LABEL } from "./tripStyles";

/**
 * "Read before you go" (design: Main, travel guides): the posts the trek picked in the trek editor (else the website's
 * featured and newest) as cards with their photo, topic, title and line, and "All travel guides" beside the heading.
 * Hidden while there are none.
 */
export const HomeGuides = async ({ guides }: { guides: readonly HomeGuide[] }) => {
  if (guides.length === 0) return null;
  const language = await currentLanguage();
  const words = CARD_WORDS[language].guides;
  const allGuides = (
    <Link href={routesOf(language).blogs} className="inline-flex min-h-11 items-center font-semibold">
      {words.all}
    </Link>
  );

  return (
    <section aria-labelledby="guides-read-h" id="travel-guides" className="flex flex-col gap-4">
      <TripHeading id="guides-read-h" eyebrow={words.eyebrow} title={words.title} action={allGuides} />
      <ul className="m-0 grid list-none grid-cols-3 gap-4 p-0 max-[799px]:grid-cols-1">
        {guides.map((guide) => (
          <li key={guide.slug} className="card group relative flex flex-col overflow-hidden p-0!">
            <div className="relative aspect-16/10 bg-sand">{guide.image && <SiteImage image={guide.image} sizes="(min-width: 800px) 270px, 100vw" className="object-cover" />}</div>
            <div className="flex flex-col gap-2 px-5 pt-4.5 pb-5.5">
              {guide.tag && <span className={CARD_LABEL}>{guide.tag}</span>}
              {/* The link's ::after covers the card, so the whole card opens the guide. */}
              <Link href={guide.href} className="font-display text-xl leading-[1.3] font-semibold text-ink no-underline after:absolute after:inset-0 group-hover:text-rust">
                {guide.title}
              </Link>
              <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={language} className="self-start" />
              {guide.text && <p className="line-clamp-3 text-[15px] text-muted">{guide.text}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
