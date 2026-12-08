import { toSimilarTreks } from "@ttn/site-data/similarTreks";

import { JsonLd } from "@/components/shared/JsonLd";
import { routesOf } from "@/lib/routes";

import { homeJsonLd } from "../homeJsonLd";
import { hasGoogleReviews } from "../reviewsPlace";
import type { HomeData } from "../types";
import { HomeAdventures } from "./HomeAdventures";
import { HomeGuides } from "./HomeGuides";
import { OtherTreks } from "./OtherTreks";
import { TrekPageBody } from "./TrekPageBody";
import { TrekTop } from "./TrekTop";

/**
 * The home page: the website's main trek at full length (design: canvas "Everest Trek Website", Home), under the top
 * typed in Pages › Home, then the website's other treks and its blogs. Until a main trek is published, only the top and
 * what else exists.
 */
export const HomePage = ({ data }: { data: HomeData }) => {
  const { language, top, trek, trekCard, otherTreks, reviews, rating, guides, company, adventures } = data;
  const hasReviews = Boolean(trek && hasGoogleReviews(trek, reviews));
  const followers = (
    <>
      <OtherTreks current={trekCard} treks={trek ? toSimilarTreks(otherTreks, trek.similar.mainSlugs) : otherTreks} language={language} title={trek?.similar.heading} intro={trek?.similar.intro} />
      <HomeAdventures section={adventures} />
      <HomeGuides guides={guides} language={language} />
    </>
  );

  return (
    <main id="main">
      {trek && <JsonLd data={homeJsonLd(trek, data.seo, routesOf(language).home, language)} />}
      {trek ? (
        <TrekPageBody trek={trek} company={company} reviews={reviews} rating={rating} top={<TrekTop top={top} trek={trek} rating={rating} hasReviews={hasReviews} mainPhoto={top.photo} />}>
          {followers}
        </TrekPageBody>
      ) : (
        <>
          <TrekTop top={top} trek={null} rating={rating} hasReviews={false} mainPhoto={top.photo} />
          {followers}
        </>
      )}
    </main>
  );
};
