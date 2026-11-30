import { isRichTextEmpty } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { localWords } from "@/lib/i18n/localWords";

import { dayMarkerOf } from "../itineraryDays";
import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { AltitudeChart } from "./AltitudeChart";
import { SECTION, SECTION_TITLE } from "./contentStyles";
import { ItineraryDayCard } from "./ItineraryDayCard";
import { ItineraryGlance } from "./ItineraryGlance";
import { ItineraryViewToggle } from "./ItineraryViewToggle";
import { TrekConsultation } from "./TrekConsultation";

type TrekItineraryProps = {
  name: string;
  itinerary: HomeTrek["itinerary"];
  /** The trek's own name for its highest point, for the altitude profile. */
  highPoint: string;
};

const DAYS_ID = "itinerary-days";
/** The first days open when the page loads (design: Outline). */
const OPEN_DAYS = 2;

/**
 * The itinerary (design: V2Home `#itinerary`): the trek editor's intro (it may hold the route map picture), the days at
 * a glance, the altitude profile, then every day on the timeline, folded or open with Outline and Detailed (all their
 * text in the HTML). Unless the trek hides it, an offer to change the itinerary closes it.
 */
export const TrekItinerary = async ({ name, itinerary, highPoint }: TrekItineraryProps) => {
  const { days } = itinerary;
  const words = (await localWords(SECTION_WORDS)).itinerary;
  return (
    <section id="itinerary" aria-labelledby="itinerary-h" className={SECTION}>
      <h2 id="itinerary-h" className={SECTION_TITLE}>
        {itinerary.heading}
      </h2>
      {!isRichTextEmpty(itinerary.intro) && (
        <RichText doc={itinerary.intro} photoSizes="(min-width: 1232px) 768px, (min-width: 1001px) 60vw, calc(100vw - 32px)" className="mt-3 flex flex-col gap-3.5 text-[17px] leading-[1.65] [&_figure]:rounded-xl" />
      )}
      <ItineraryGlance days={days} />
      {days.length > 1 && (
        <div className="mt-4">
          <AltitudeChart days={days} highPointName={highPoint} />
        </div>
      )}
      <div className="mt-4.5 flex justify-end">
        <ItineraryViewToggle listId={DAYS_ID} />
      </div>
      <ol id={DAYS_ID} aria-label={words.days} className="m-0 mt-3 list-none p-0">
        {days.map((day, index) => (
          <ItineraryDayCard key={day.number} day={day} marker={dayMarkerOf(day, index, days.length)} isOpen={index < OPEN_DAYS} />
        ))}
      </ol>
      {itinerary.showsCustomization && <TrekConsultation name={name} />}
    </section>
  );
};
