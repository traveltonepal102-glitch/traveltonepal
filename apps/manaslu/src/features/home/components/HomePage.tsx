import { toSimilarTreks } from "@ttn/site-data/similarTreks";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { homeJsonLd } from "../homeJsonLd";
import { showsGoogleReviews } from "../reviewsSlot";
import type { HomeData } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { HomeAdventures } from "./HomeAdventures";
import { HomeGallery } from "./HomeGallery";
import { HomeGuides } from "./HomeGuides";
import { HomeTitle } from "./HomeTitle";
import { OtherTreks } from "./OtherTreks";
import { TrekPageBody } from "./TrekPageBody";

/**
 * The home page: the region's main trek at full length (design: Manaslu-Home), under the top typed in Pages › Home, then
 * the website's other treks and its travel guides. Until a main trek is published, only the top and what else exists.
 */
export const HomePage = ({ data }: { data: HomeData }) => {
  const { language, top, trek, trekCard, otherTreks, reviews, rating, guides, company, adventures } = data;
  const words = TREK_PAGE_WORDS[language].top;

  return (
    <main id="main">
      {trek && <JsonLd data={homeJsonLd(trek, data.seo, routesOf(language).home)} />}
      <section aria-label={words.label} className="wrap flex flex-col gap-5 pt-7">
        {trek && <Breadcrumbs items={[{ label: words.home, href: routesOf(language).home }, { label: trek.name }]} />}
        <HomeTitle top={top} trek={trek} rating={rating} hasReviews={showsGoogleReviews(trek, reviews)} />
        <HomeGallery main={top.photo} photos={trek?.photos ?? []} title={trek?.name ?? SITE_NAME} />
      </section>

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
