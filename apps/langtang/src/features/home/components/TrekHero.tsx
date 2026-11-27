import type { SiteImageSource } from "@ttn/site-data/images";
import type { ReactNode } from "react";

import { outlineOnDarkButton, pandaButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";

import type { HomeTop, HomeTrek } from "../types";
import { HeroFacts } from "./HeroFacts";
import { HeroPriceCard } from "./HeroPriceCard";

type TrekHeroProps = {
  top: HomeTop;
  trek: HomeTrek | null;
  /** The page's chosen photo (Pages › Home); a trek's own page takes the trek's cover. */
  photo?: SiteImageSource;
  /** Above the words on a trek's own page (its breadcrumbs); the home page has none. */
  before?: ReactNode;
};

/**
 * The top of a trek's page (design: Home, hero): the page's photo under a night veil (the LCP image, so it loads first),
 * the label, the H1, the intro and the way down to the itinerary and the map, the price card beside them; then the key
 * facts across the photo and the tail stripe. Without a trek (a website still being set up), only the words.
 */
export const TrekHero = ({ top, trek, photo, before }: TrekHeroProps) => {
  const eyebrow = top.eyebrow || (trek?.place ? `${trek.place} · Nepal` : "");
  const hasPrices = Boolean(trek && trek.pricing.prices.length > 0);

  return (
    <>
      <section aria-labelledby="hero-h" className="relative overflow-hidden bg-night text-snow">
        {photo && <SiteImage image={photo} isPriority sizes="100vw" className="object-cover object-[60%_30%]" />}
        <span aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-night/92 via-night/75 via-38% to-night/15 max-md:bg-none max-md:bg-night/72" />
        <div className="wrap relative flex flex-wrap items-end justify-between gap-10 pt-[clamp(40px,9vw,120px)] pb-12">
          <div className="flex max-w-160 flex-[1_1_480px] flex-col gap-5">
            {before}
            {eyebrow && <span className="eyebrow text-panda!">{eyebrow}</span>}
            <h1 id="hero-h" className="text-display font-extrabold">
              {top.heading}
            </h1>
            {top.intro && <p className="max-w-130 text-[19px] leading-[1.6] text-on-night">{top.intro}</p>}
            {trek && (
              <div className="actions">
                {trek.sections.includes("itinerary") && (
                  <a href="#itinerary" className={pandaButton}>
                    {top.buttonLabel}
                  </a>
                )}
                {trek.sections.includes("route_map") && (
                  <a href="#route_map" className={outlineOnDarkButton}>
                    {top.secondLabel || "Route map"}
                  </a>
                )}
              </div>
            )}
          </div>
          {trek && hasPrices && <HeroPriceCard trek={trek} />}
        </div>
        {trek && trek.facts.length > 0 && <HeroFacts facts={trek.facts} />}
      </section>
      <div aria-hidden="true" className="tail-stripe" />
    </>
  );
};
