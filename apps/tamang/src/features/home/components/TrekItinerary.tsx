import { isRichTextEmpty } from "@ttn/ui/lib/richText";

import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { RichText } from "@/components/shared/RichText";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { highestDayOf } from "../altitudeProfile";
import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { AltitudeProfile } from "./AltitudeProfile";
import { OpenAllDaysButton } from "./OpenAllDaysButton";
import { SECTION_IDS } from "./sectionIds";
import { TripDayCard } from "./TripDayCard";
import { TripHeading } from "./TripHeading";

type TrekItineraryProps = { trekName: string; itinerary: HomeTrek["itinerary"] };

const DAYS_ID = "itinerary-days";

/** "Want a slower or longer version?" (a sand box under the days), unless the trek editor hides it. */
const CustomizeBand = async ({ trekName }: { trekName: string }) => {
  const [{ email, phoneDigits }, { itinerary: words }] = await Promise.all([getSiteSettings(), localWords(SECTION_WORDS)]);
  if (!email && !phoneDigits) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-solid border-line bg-snow px-6 py-5 max-sm:px-4.5">
      <div className="min-w-0 flex-[1_1_300px]">
        <p className="font-display text-[19px] leading-[1.3] font-semibold">{words.customizeTitle}</p>
        <p className="mt-1 text-[15px] text-muted">{words.customizeText(trekName)}</p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <WhatsAppLink phoneDigits={phoneDigits} message={words.whatsAppMessage(trekName)} className="min-h-11! px-4!">
          WhatsApp
        </WhatsAppLink>
        <ViberLink phoneDigits={phoneDigits} className="min-h-11! px-4!">
          Viber
        </ViberLink>
        <EmailLink email={email} subject={words.emailSubject(trekName)} className="min-h-11! px-4!">
          {words.email}
        </EmailLink>
      </div>
    </div>
  );
};

/**
 * The day-by-day plan (design: Main, itinerary): the heading with "Open all days", the trek editor's intro, the days on
 * a stone line (the highest in clay; the first open), the altitude profile, then the way to ask for a different pace.
 */
export const TrekItinerary = async ({ trekName, itinerary }: TrekItineraryProps) => {
  const words = await localWords(SECTION_WORDS);
  const highestNumber = highestDayOf(itinerary.days)?.number;
  return (
    <section aria-labelledby="itinerary-h" id={SECTION_IDS.itinerary} className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <TripHeading
          id="itinerary-h"
          eyebrow={words.itinerary.eyebrow}
          title={itinerary.heading}
          size="block"
          action={itinerary.days.length > 1 ? <OpenAllDaysButton listId={DAYS_ID} /> : undefined}
        />
        {!isRichTextEmpty(itinerary.intro) && <RichText doc={itinerary.intro} photoSizes="(min-width: 1240px) 812px, 100vw" className="flex max-w-180 flex-col gap-3 [--text-measure:none]" />}
      </div>
      <ol id={DAYS_ID} className="m-0 flex list-none flex-col p-0">
        {itinerary.days.map((day, index) => (
          <TripDayCard key={day.number} day={day} isHighest={day.number === highestNumber} isOpen={index === 0} />
        ))}
      </ol>
      <AltitudeProfile days={itinerary.days} />
      {itinerary.showsCustomization && <CustomizeBand trekName={trekName} />}
    </section>
  );
};
