import type { GuideDay } from "@ttn/site-data/guideBlocks";
import Link from "next/link";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { AltitudeChart } from "@/features/home/components/AltitudeChart";
import { ItineraryDayCard } from "@/features/home/components/ItineraryDayCard";
import { topPlaceOf } from "@/features/home/topPlace";
import type { HomeDay, HomeTrekCard } from "@/features/home/types";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

const toHomeDay = (day: GuideDay): HomeDay => {
  const { dayNumber, title, subtitle, duration, altitudeM, isHighPoint, body, place, highPlace, sleepAltitudeM } = day;
  return { number: dayNumber, title, subtitle, duration, altitudeM, topPlace: topPlaceOf(day), isHighPoint, body, place, highPlace, nightAltitudeM: sleepAltitudeM ?? altitudeM };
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
        <Link href={trek.href} className="inline-flex min-h-11 items-center gap-1.5 self-start font-bold">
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
      {heading && <h3 className="text-xl">{heading}</h3>}
      <AltitudeChart days={days.map(toHomeDay)} />
    </section>
  );
};
