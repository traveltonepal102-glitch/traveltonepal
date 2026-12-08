import { toSimilarTreks } from "@ttn/site-data/similarTreks";

import { JsonLd } from "@/components/shared/JsonLd";
import { routesOf } from "@/lib/routes";

import { homeJsonLd } from "../homeJsonLd";
import { hasGoogleReviews } from "../reviewsPlace";
import type { HomeData } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { HomeAdventures } from "./HomeAdventures";
import { HomeGuides } from "./HomeGuides";
import { OtherTreks } from "./OtherTreks";
import { TrekPageBody } from "./TrekPageBody";
import { TrekTop } from "./TrekTop";

/**
 * The home page: the region's main trek at full length (design: canvas "Annapurna Trekking Home Page"), under the top
 * typed in Pages › Home, then the website's other treks and its blogs. Until a main trek is published, only the top
 * and what else exists.
 */
export const HomePage = ({ data }: { data: HomeData }) => {
  const { language, top, trek, trekCard, otherTreks, reviews, rating, guides, company, adventures } = data;
  const breadcrumbs = trek ? [{ label: TREK_PAGE_WORDS[language].top.home, href: routesOf(language).home }, { label: trek.name }] : [];

  return (
    <main id="main">
      {trek && <JsonLd data={homeJsonLd(trek, data.seo, routesOf(language).home, language)} />}
      <TrekTop breadcrumbs={breadcrumbs} top={top} trek={trek} rating={rating} hasReviews={Boolean(trek && hasGoogleReviews(trek, reviews))} />

      {trek ? (
        <TrekPageBody trek={trek} company={company} reviews={reviews} rating={rating}>
          <OtherTreks current={trekCard} treks={toSimilarTreks(otherTreks, trek.similar.mainSlugs)} title={trek.similar.heading} intro={trek.similar.intro} />
          <HomeAdventures section={adventures} />
          <HomeGuides guides={guides} />
        </TrekPageBody>
      ) : (
        <div className="pt-10">
          <OtherTreks current={null} treks={otherTreks} />
          <HomeAdventures section={adventures} />
          <HomeGuides guides={guides} />
        </div>
      )}
    </main>
  );
};
