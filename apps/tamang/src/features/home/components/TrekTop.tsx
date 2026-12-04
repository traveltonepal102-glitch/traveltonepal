import type { SiteImageSource } from "@ttn/site-data/images";

import { creamButton, outlineOnDarkButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";

import type { HomeTop, HomeTrek } from "../types";
import { PRICE_ID, SECTION_IDS } from "./sectionIds";

type TrekTopProps = {
  trek: HomeTrek;
  /** Pages › Home's top on the home page, the trek's own (its headline and summary) on its page. */
  top: HomeTop;
  /** The page's main photo, the LCP image. */
  photo?: SiteImageSource;
};

/** The photo's slanted top edge (design: the hero image), like a stone roof's line. */
const ROOF_EDGE = "[clip-path:polygon(0_16%,36%_0,100%_19%,100%_100%,0_100%)]";

/**
 * The hero (design: Main, "Hero"): on charcoal, the label (the page's eyebrow, else the trek's region), the H1, the
 * intro, the buttons to the itinerary and to the price card, and the trek editor's photo badges as a small line; the
 * page's photo beside it with a slanted top and its caption; the slab band under it. A blank part is left out.
 */
export const TrekTop = ({ trek, top, photo }: TrekTopProps) => {
  const label = top.eyebrow || trek.place;
  const hasItinerary = trek.sections.includes("itinerary");

  return (
    <section className="bg-night text-on-night">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-14 py-[clamp(40px,6vw,72px)] min-[800px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex flex-col gap-5.5">
          {label && <p className="eyebrow text-rose">{label}</p>}
          <h1 className="text-display text-on-night">{top.heading}</h1>
          {top.intro && <p className="max-w-140 text-lead text-on-night-muted">{top.intro}</p>}
          <div className="flex flex-wrap gap-3">
            {hasItinerary && top.buttonLabel && (
              <a href={`#${SECTION_IDS.itinerary}`} className={creamButton}>
                {top.buttonLabel}
              </a>
            )}
            {top.secondLabel && (
              <a href={`#${PRICE_ID}`} className={outlineOnDarkButton}>
                {top.secondLabel}
              </a>
            )}
          </div>
          {trek.top.badges.length > 0 && (
            <ul className="m-0 flex list-none flex-wrap gap-x-5.5 gap-y-2 p-0 pt-1.5 text-sm text-on-night-muted">
              {trek.top.badges.map((badge) => (
                <li key={badge.label}>{badge.label}</li>
              ))}
            </ul>
          )}
        </div>
        {photo && (
          <figure className="relative m-0 w-full justify-self-center max-[799px]:max-w-105">
            <div className={`relative aspect-4/5 w-full overflow-hidden ${ROOF_EDGE}`}>
              <SiteImage image={photo} isPriority sizes="(min-width: 1240px) 460px, (min-width: 800px) 38vw, 420px" className="object-cover" />
            </div>
            {photo.caption && <figcaption className="absolute bottom-3.5 left-3.5 max-w-[calc(100%-28px)] rounded-sm bg-night/80 px-3 py-1.5 text-[13px] leading-[1.4] text-on-night">{photo.caption}</figcaption>}
          </figure>
        )}
      </div>
      <div aria-hidden="true" className="slab h-14" />
    </section>
  );
};
