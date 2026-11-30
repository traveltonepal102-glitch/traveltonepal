import type { GuideDay } from "@ttn/site-data/guideBlocks";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { AltitudeChart } from "@/features/home/components/AltitudeChart";
import { ItineraryDayCard } from "@/features/home/components/ItineraryDayCard";
import { topPlaceOf } from "@/features/home/topPlace";
import { trekFacts } from "@/features/home/trekFacts";
import type { HomeDay, HomeTrekCard } from "@/features/home/types";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

const toHomeDay = (day: GuideDay): HomeDay => {
  const { dayNumber, title, subtitle, duration, altitudeM, isHighPoint, body } = day;
  return { number: dayNumber, title, subtitle, duration, altitudeM, topPlace: topPlaceOf(day), isHighPoint, body };
};

/** A trek named in the blog, as one link (to its page in the page's language, else its German page, saying so). */
export const BlogTrekCard = async ({ trek }: { trek: HomeTrekCard }) => {
  const language = await currentLanguage();
  const inner = (
    <>
      <span className="relative block aspect-4/3 w-24 flex-none overflow-hidden rounded-[10px] bg-sky sm:w-36">{trek.image && <SiteImage image={{ ...trek.image, alt: "" }} sizes="144px" className="object-cover" />}</span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span lang={trek.language === language ? undefined : trek.language} className="font-display text-xl leading-6.5 font-semibold text-ink">
          {trek.name}
        </span>
        <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />
        <span className="text-[15px] leading-5.5 text-muted">{trekFacts(trek, language)}</span>
      </span>
    </>
  );
  const box = "flex items-center gap-4 rounded-2xl border border-solid border-line p-3 text-text no-underline";
  return trek.hasPage ? (
    <Link href={trek.href} className={`${box} shadow-card hover:border-navy`}>
      {inner}
      <TrailIcon name="arrow" size={18} className="mr-2 ml-auto flex-none text-navy max-sm:hidden" />
    </Link>
  ) : (
    <div className={box}>{inner}</div>
  );
};

/** Some days from a trek's plan, with their number in the trek, and the way to the whole plan. */
export const BlogDays = async ({ trek, days }: { trek: HomeTrekCard; days: readonly GuideDay[] }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={words.daysFrom(trek.name)} className="flex flex-col gap-2">
      <ol>
        {days.map((day) => (
          <ItineraryDayCard key={day.dayNumber} day={toHomeDay(day)} />
        ))}
      </ol>
      {trek.hasPage && (
        <Link href={trek.href} className="inline-flex min-h-11 items-center gap-1.5 self-start font-semibold">
          {words.everyDay(trek.name)}
          <TrailIcon name="arrow" size={16} />
        </Link>
      )}
    </section>
  );
};

/** The altitude of a trek's whole plan. */
export const BlogAltitude = async ({ heading, trek, days }: { heading: string; trek: HomeTrekCard; days: readonly GuideDay[] }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={heading || words.altitudeOn(trek.name)} className="flex flex-col gap-3">
      {heading && <h3>{heading}</h3>}
      <AltitudeChart days={days.map(toHomeDay)} />
    </section>
  );
};
