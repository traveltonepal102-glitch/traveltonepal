import type { SiteImageSource } from "@ttn/site-data/images";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";

import type { HomeTrek } from "../types";

type TrekHighlightsProps = {
  highlights: HomeTrek["highlights"];
  /** The trek's photos not shown above (the hero's and the overview's): one per card, in order. */
  photos: readonly SiteImageSource[];
};

/**
 * "What you will see" (design: Home, highlights): a card per highlight from the trek editor, its photo under a night
 * veil with the number, title and words on it; a card without a photo keeps the night ground.
 */
export const TrekHighlights = ({ highlights, photos }: TrekHighlightsProps) => (
  <section aria-labelledby="highlights-h" id="highlights" className="flex flex-col gap-7">
    <SectionHeading id="highlights-h" eyebrow="Highlights" title={highlights.heading} />
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4 p-0">
      {highlights.points.map((point, index) => {
        const photo = photos[index];
        return (
          <li key={point.title} className="relative flex min-h-85 flex-col justify-end overflow-hidden rounded-lg bg-night text-snow">
            {photo && <SiteImage image={photo} sizes="(min-width: 1240px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover" />}
            <div className="relative flex flex-col gap-1 bg-linear-to-b from-night/0 to-night/90 to-62% px-5 pt-18 pb-5">
              <span aria-hidden="true" className="eyebrow text-panda!">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[22px] leading-[1.25]">{point.title}</h3>
              {point.text && <p className="text-sm leading-normal text-on-night">{point.text}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  </section>
);
