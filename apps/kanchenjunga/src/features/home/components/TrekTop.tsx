import type { SiteImageSource } from "@ttn/site-data/images";
import type { ReactNode } from "react";

import { SiteImage } from "@/components/ui/SiteImage";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeRating, HomeTop, HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { HomeTitle } from "./HomeTitle";
import { RouteRidge } from "./RouteRidge";
import { TrekFacts } from "./TrekFacts";

type TrekTopProps = {
  top: HomeTop;
  trek: HomeTrek | null;
  rating: HomeRating | null;
  hasReviews: boolean;
  /** The page's chosen photo, behind the words; the trek's cover without one. */
  mainPhoto?: SiteImageSource;
  /** Above the title on a trek's own page (its breadcrumbs); the home page has none. */
  before?: ReactNode;
};

/** The veil keeps white words readable over any photo (design: darkest behind the words, lighter to the right). */
const VEIL = "bg-[linear-gradient(90deg,rgb(25_25_25/0.84)_0%,rgb(25_25_25/0.58)_55%,rgb(25_25_25/0.32)_100%)]";

/**
 * The top of a trek's page (design: Home, hero): the page's photo under a charcoal veil (the LCP image), the words and
 * buttons on it, the key facts in a white strip along its bottom; then the route's altitude ridge on snow. Without a
 * trek (a website still being set up), only the photo and the words.
 */
export const TrekTop = async ({ top, trek, rating, hasReviews, mainPhoto, before }: TrekTopProps) => {
  const { label } = (await localWords(TREK_PAGE_WORDS)).top;
  const photo = mainPhoto ?? trek?.photos[0];
  return (
    <>
      <section aria-label={label} className="relative isolate overflow-hidden bg-charcoal text-white">
        {photo && <SiteImage image={photo} sizes="100vw" isPriority className="-z-10 object-cover" />}
        <div aria-hidden="true" className={`absolute inset-0 -z-10 ${VEIL}`} />
        <div className="wrap flex flex-col pt-8 md:pt-10">
          {before && <div className="text-white/85 [&_[aria-current]]:text-white [&_a]:text-white/85 [&_a:hover]:text-white">{before}</div>}
          <div className={before ? "pt-9 md:pt-12" : "pt-6 md:pt-10"}>
            <HomeTitle top={top} trek={trek} rating={rating} hasReviews={hasReviews} />
          </div>
          {trek && trek.topFacts.length > 0 ? <TrekFacts facts={trek.topFacts} /> : <div className="h-12 md:h-16" />}
        </div>
      </section>
      {trek && <RouteRidge trek={trek} />}
    </>
  );
};
