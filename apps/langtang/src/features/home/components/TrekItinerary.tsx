import { isRichTextEmpty } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ExpandablePhoto } from "@/components/shared/photo-viewer/ExpandablePhoto";
import { formatAltitude } from "@/lib/format";

import type { HomeDay, HomeTrek } from "../types";
import { AltitudeProfile } from "./AltitudeProfile";
import { ItineraryAccordion } from "./ItineraryAccordion";

/** "Kathmandu to Thulosyabru (2,210 m)" → "Kathmandu to Thulosyabru": the row's title (the altitude has its own pill). */
const routeOf = (title: string) => title.replace(/\s*\([^)]*\)\s*$/, "");

/** The pill: where the day sleeps, or "3,830–4,984 m" on a day that climbs higher and comes back down. */
const altitudeOf = (day: HomeDay) =>
  day.altitudeM > day.nightAltitudeM ? `${formatAltitude(day.nightAltitudeM).replace(" m", "")}–${formatAltitude(day.altitudeM)}` : formatAltitude(day.nightAltitudeM);

/**
 * A day's open panel, as wide as the day's row: what the day passes (its subtitle), its text from the trek editor and its
 * photo (opens full size). On wide screens the photo sits beside the text, so the panel fills the width without a photo
 * taller than the screen; on phones it comes first.
 */
const DayPanel = ({ day }: { day: HomeDay }) => (
  <div className="flex flex-col gap-3">
    {day.subtitle && <p className="text-[15px] font-bold text-rust">{day.subtitle}</p>}
    <div className={day.photo ? "flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(300px,40%)] lg:items-start lg:gap-8" : ""}>
      {day.photo && (
        <ExpandablePhoto
          photo={day.photo}
          title={`Day ${day.number}: ${day.title}`}
          sizes="(min-width: 1024px) 460px, 100vw"
          className="relative aspect-video w-full overflow-hidden rounded-md bg-sand lg:sticky lg:top-24 lg:order-2 lg:aspect-[4/3]"
        />
      )}
      <RichText doc={day.body} className="flex flex-col gap-3" headingLevel={4} />
    </div>
  </div>
);

/**
 * The day-by-day plan (design: Home, itinerary): the heading with "Open all days", the trek editor's intro, the
 * altitude profile drawn from the days, then the days that open in place.
 */
export const TrekItinerary = ({ itinerary }: { itinerary: HomeTrek["itinerary"] }) => (
  <section aria-labelledby="itinerary-h" id="itinerary">
    <ItineraryAccordion
      heading={<SectionHeading id="itinerary-h" eyebrow="Itinerary" title={itinerary.heading} />}
      days={itinerary.days.map((day) => ({
        number: day.number,
        title: routeOf(day.title),
        line: [`Day ${day.number}`, day.duration].filter(Boolean).join(" · "),
        altitude: altitudeOf(day),
        isHighPoint: day.isHighPoint,
      }))}
      panels={itinerary.days.map((day) => (
        <DayPanel key={day.number} day={day} />
      ))}
    >
      {!isRichTextEmpty(itinerary.intro) && <RichText doc={itinerary.intro} photoSizes="(min-width: 1240px) 1144px, 100vw" className="flex flex-col gap-4 text-lead" />}
      <AltitudeProfile days={itinerary.days} />
    </ItineraryAccordion>
  </section>
);
