import { isRichTextEmpty } from "@ttn/ui/lib/richText";

import { EmailLink, ViberLink, WhatsAppLink } from "@/components/shared/ContactLinks";
import { RichText } from "@/components/shared/RichText";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { TripDayCard } from "./TripDayCard";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

type TrekItineraryProps = { trekName: string; itinerary: HomeTrek["itinerary"] };

/** "Want a slower or longer version?" (design: the fur band under the days), unless the trek editor hides it. */
const CustomizeBand = async ({ trekName }: { trekName: string }) => {
  const [{ email, phoneDigits }, { itinerary: words }] = await Promise.all([getSiteSettings(), localWords(SECTION_WORDS)]);
  if (!email && !phoneDigits) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-md bg-fur px-6 py-5">
      <div className="min-w-0 flex-[1_1_300px]">
        <p className="text-base leading-[1.3] font-bold">{words.customizeTitle}</p>
        <p className="mt-1 text-sm text-muted">{words.customizeText(trekName)}</p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <WhatsAppLink phoneDigits={phoneDigits} message={words.whatsAppMessage(trekName)} className="min-h-10.5! px-4!">
          WhatsApp
        </WhatsAppLink>
        <ViberLink phoneDigits={phoneDigits} className="min-h-10.5! px-4!">
          Viber
        </ViberLink>
        <EmailLink email={email} subject={words.emailSubject(trekName)} className="min-h-10.5! px-4!">
          {words.email}
        </EmailLink>
      </div>
    </div>
  );
};

/** The day-by-day plan (design: Home, itinerary): the heading and the trek editor's intro, a card per day, then the way to ask for a different pace. */
export const TrekItinerary = async ({ trekName, itinerary }: TrekItineraryProps) => {
  const words = await localWords(SECTION_WORDS);
  return (
    <section aria-labelledby="itinerary-h" id={SECTION_IDS.itinerary} className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-3 pt-2">
        <TripHeading id="itinerary-h" eyebrow={words.itinerary.eyebrow} title={itinerary.heading} size="block" />
        {!isRichTextEmpty(itinerary.intro) && <RichText doc={itinerary.intro} photoSizes="(min-width: 1240px) 812px, 100vw" className="flex flex-col gap-3 text-base leading-[1.65]" />}
      </div>
      <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
        {itinerary.days.map((day) => (
          <TripDayCard key={day.number} day={day} />
        ))}
      </ol>
      {itinerary.showsCustomization && <CustomizeBand trekName={trekName} />}
    </section>
  );
};
