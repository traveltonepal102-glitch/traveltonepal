import type { SiteImageSource } from "@ttn/site-data/images";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

type TrekHighlightsProps = { highlights: HomeTrek["highlights"]; photo?: SiteImageSource };

/**
 * The trek's highlights (design: Highlights): as wide as the page on charcoal, a photo filling the left half (its
 * caption in a red label) and the highlights numbered 01, 02… on the right.
 */
export const TrekHighlights = async ({ highlights, photo }: TrekHighlightsProps) => {
  const words = (await localWords(SECTION_WORDS)).highlights;
  return (
    <section aria-labelledby="highlights-h" id="highlights" className="grid bg-charcoal text-white lg:grid-cols-[5fr_7fr]">
      {photo && (
        <div className="relative min-h-56 sm:min-h-72 lg:min-h-0">
          <SiteImage image={photo} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          {photo.caption && <p className="absolute bottom-5 left-5 m-0 rounded-xs bg-rhodo px-3 py-2 text-[13px] leading-4 font-semibold tracking-widest uppercase max-sm:bottom-5 max-sm:left-5">{photo.caption}</p>}
        </div>
      )}
      <div className={`flex flex-col gap-5 px-[var(--gutter)] py-14 max-lg:py-11 lg:px-12 xl:px-16 ${photo ? "" : "lg:col-span-2 lg:mx-auto"}`}>
        <SectionHeading id="highlights-h" eyebrow={words.eyebrow} title={highlights.heading} isOnDark />
        <ol className="m-0 grid list-none gap-x-10 p-0 sm:grid-cols-2">
          {highlights.points.map((point, index) => (
            <li key={point.title} className="flex gap-4 border-0 border-t border-solid border-white/16 py-4.5">
              <span aria-hidden="true" className="w-9 flex-none text-[24px] leading-none font-bold text-rhodo-light">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[17px]! leading-6! text-white!">{point.title}</h3>
                {point.text && <p className="m-0 mt-1.5 text-[15px] leading-6 text-white/80">{point.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
