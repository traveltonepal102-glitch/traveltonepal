import { getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteImageSource } from "@ttn/site-data/images";
import { isRichTextEmpty } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { whatsAppButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeFact, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { ItineraryDayPanel } from "./ItineraryDayPanel";
import { ItineraryDays } from "./ItineraryDays";

type TrekItineraryProps = { name: string; itinerary: HomeTrek["itinerary"]; facts: readonly HomeFact[]; photo?: SiteImageSource };

/** "Day 3 to Kyang (3,850 m)" → "Day 3 to Kyang": the row's short line (the altitude has its own pill). */
const routeOf = (title: string) => title.replace(/\s*\([^)]*\)\s*$/, "");

/**
 * The day-by-day plan on snow (design: Itinerary): the heading with "Expand all days", the intro, the day rows beside the
 * trek's facts (a photo over them), and how to change the route.
 */
export const TrekItinerary = async ({ name, itinerary, facts, photo }: TrekItineraryProps) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].itinerary;
  return (
    <section aria-labelledby="itinerary-h" id="itinerary" className="flex flex-col gap-4">
      <ItineraryDays
        heading={<SectionHeading id="itinerary-h" eyebrow={words.eyebrow} title={itinerary.heading} />}
        days={itinerary.days.map((day) => ({ number: day.number, title: routeOf(day.title), subtitle: day.subtitle || day.place, duration: day.duration, altitude: formatAltitude(day.altitudeM, language), isHighPoint: day.isHighPoint }))}
        panels={itinerary.days.map((day) => <ItineraryDayPanel key={day.number} day={day} />)}
        intro={!isRichTextEmpty(itinerary.intro) && <RichText doc={itinerary.intro} photoSizes="(min-width: 1280px) 780px, 100vw" className="flex max-w-195 flex-col gap-3 text-[17px] leading-7 text-text" />}
        aside={
          facts.length > 0 && (
            <aside aria-labelledby="trek-facts-h" className="overflow-hidden rounded-lg border border-solid border-line bg-white lg:sticky lg:top-24">
              {photo && (
                <div className="relative aspect-[16/8] max-lg:hidden">
                  <SiteImage image={photo} sizes="360px" className="object-cover" />
                </div>
              )}
              <div className="px-5 pt-4.5 pb-3">
                <h3 id="trek-facts-h" className="mb-1 text-lg!">
                  {words.facts}
                </h3>
                <dl className="m-0 grid max-lg:grid-cols-2 max-lg:gap-x-5 max-sm:gap-x-3">
                  {facts.map((fact) => (
                    <div key={fact.label} className="flex items-center gap-3 border-0 border-t border-solid border-line py-2.25 first:border-t-0 max-lg:[&:nth-child(2)]:border-t-0">
                      <span className="inline-flex size-8 flex-none items-center justify-center rounded-brand bg-snow text-rhodo max-sm:hidden">
                        <TrailIcon name={fact.icon} size={20} />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[11px] leading-3.5 font-semibold tracking-[0.16em] text-muted uppercase">{fact.label}</dt>
                        <dd className="m-0 mt-0.5 text-[15px] leading-5 font-semibold text-charcoal">{fact.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          )
        }
      />
      {itinerary.showsCustomization && (
        <section aria-labelledby="custom-h" className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-lg border border-solid border-line bg-snow px-5 py-4">
          <div className="flex flex-[1_1_360px] items-start gap-3.5">
            <span className="inline-flex size-11 flex-none items-center justify-center rounded-brand bg-rhodo-tint text-rhodo">
              <TrailIcon name="route" size={22} />
            </span>
            <div className="flex flex-col gap-1">
              <h3 id="custom-h" className="text-lg! leading-6!">
                {words.customTitle}
              </h3>
              <p className="m-0 text-base leading-6.25 text-muted">{words.customText}</p>
            </div>
          </div>
          <a href={getWhatsAppUrl(words.whatsAppMessage(name))} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
            <WhatsAppLogo />
            {words.button}
          </a>
        </section>
      )}
    </section>
  );
};
