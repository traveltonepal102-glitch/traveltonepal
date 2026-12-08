import type { GuideDay } from "@ttn/site-data/guideBlocks";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { AltitudeChart } from "@/features/home/components/AltitudeChart";
import { topPlaceOf } from "@/features/home/topPlace";
import type { HomeDay, HomeTrekCard } from "@/features/home/types";
import { formatAltitude, formatDays, formatUsd } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { BlogDayCard } from "./BlogDayCard";
import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

const toHomeDay = (day: GuideDay): HomeDay => {
  const { dayNumber, title, subtitle, duration, altitudeM, isHighPoint, body, place, sleepAltitudeM } = day;
  return { number: dayNumber, title, subtitle, duration, altitudeM, topPlace: topPlaceOf(day), isHighPoint, body, place, nightAltitudeM: sleepAltitudeM ?? altitudeM };
};

/** A trek named in the blog, as one card (design: "The trek in this guide"): its photo beside its facts and price. */
export const BlogTrekCard = async ({ trek }: { trek: HomeTrekCard }) => {
  const [language, words] = await Promise.all([currentLanguage(), localWords(BLOG_BLOCK_WORDS)]);
  const facts: [TrailIconName, string][] = [
    ...(trek.days ? [["clock", formatDays(trek.days, language)] as [TrailIconName, string]] : []),
    ...(trek.maxAltitudeM ? [["mountain", formatAltitude(trek.maxAltitudeM, language)] as [TrailIconName, string]] : []),
    ...(trek.difficulty ? [["trend", trek.difficulty] as [TrailIconName, string]] : []),
  ];
  const inner = (
    <>
      <span className="relative block aspect-16/10 flex-none bg-rhodo-tint sm:aspect-auto sm:w-56 md:w-70">{trek.image && <SiteImage image={trek.image} sizes="(min-width: 768px) 280px, (min-width: 640px) 224px, 100vw" className="object-cover" />}</span>
      <span className="flex min-w-0 flex-col gap-2.5 px-6 py-6">
        <span className="text-xs leading-4 font-semibold tracking-[0.16em] text-rhodo uppercase">{words.trekInGuide}</span>
        <span lang={trek.language === language ? undefined : trek.language} className="text-2xl leading-7.5 font-bold text-charcoal">
          {trek.name}
        </span>
        {facts.length > 0 && (
          <span className="flex flex-wrap gap-x-4.5 gap-y-1 text-[15px] leading-5.5 text-muted">
            {facts.map(([icon, text]) => (
              <span key={icon} className="inline-flex items-center gap-1.5">
                <TrailIcon name={icon} size={17} className="text-rhodo" />
                {text}
              </span>
            ))}
          </span>
        )}
        {trek.priceFromUsd !== null && (
          <span className="text-base leading-6 text-text">
            {words.from} <strong className="text-[22px] font-bold text-charcoal">{formatUsd(trek.priceFromUsd, language, trek.currency)}</strong>
          </span>
        )}
        {trek.hasPage && <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />}
        {trek.hasPage && (
          <span className="inline-flex items-center gap-2 font-bold text-rhodo">
            {words.viewTrek}
            <TrailIcon name="arrow" size={18} />
          </span>
        )}
      </span>
    </>
  );
  const box = "flex overflow-hidden rounded-lg border border-solid border-line text-text no-underline max-sm:flex-col";
  return trek.hasPage ? (
    <Link href={trek.href} className={`${box} transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0`}>
      {inner}
    </Link>
  ) : (
    <div className={box}>{inner}</div>
  );
};

/** Some days from a trek's plan on snow (design: "Key days on the …"), with their number in the trek, and the way to the whole plan. */
export const BlogDays = async ({ trek, days }: { trek: HomeTrekCard; days: readonly GuideDay[] }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={words.daysFrom(trek.name)} className="rounded-lg bg-snow p-5 md:p-7">
      <p className="mb-4 flex items-start gap-2.5 text-sm leading-5.5 font-bold tracking-[0.18em] text-rhodo uppercase">
        <TrailIcon name="route" size={20} className="flex-none" />
        {words.keyDays(trek.name)}
      </p>
      <ol className="flex flex-col gap-3">
        {days.map((day) => (
          <BlogDayCard key={day.dayNumber} day={day} />
        ))}
      </ol>
      {trek.hasPage && (
        <Link href={trek.href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold no-underline">
          {words.everyDay(trek.name)}
          <TrailIcon name="arrow" size={18} />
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
