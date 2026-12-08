import { toSimilarTreks } from "@ttn/site-data/similarTreks";

import { JsonLd } from "@/components/shared/JsonLd";

import { homeJsonLd } from "../homeJsonLd";
import { showsWhyBook } from "../trekPageSections";
import type { HomeData } from "../types";
import { HomeAdventures } from "./HomeAdventures";
import { HomeGuides } from "./HomeGuides";
import { OtherTreks } from "./OtherTreks";
import { TrekPageBody } from "./TrekPageBody";
import { TrekTop } from "./TrekTop";
import { WhyBookWithUs } from "./WhyBookWithUs";

/**
 * The home page: the website's main trek at full length (design: V2Home), under the top typed in Pages › Home (its
 * photo the mosaic's large one, else the trek's cover), then the website's other treks, its blogs and why book with
 * us. Until a main trek is published, only the top and what else exists.
 */
export const HomePage = ({ data }: { data: HomeData }) => {
  const { top, trek, trekCard, otherTreks, reviews, rating, guides, company, adventures } = data;
  const mainPhoto = top.photo ?? trek?.photos[0];
  const followers = (
    <>
      <OtherTreks current={trekCard} treks={trek ? toSimilarTreks(otherTreks, trek.similar.mainSlugs) : otherTreks} title={trek?.similar.heading} intro={trek?.similar.intro} />
      <HomeAdventures section={adventures} />
      <HomeGuides guides={guides} />
      {trek && showsWhyBook(trek, company.promises.length > 0) && <WhyBookWithUs company={company} />}
    </>
  );

  return (
    <main id="main">
      {trek && <JsonLd data={homeJsonLd(trek, data.seo)} />}
      {trek ? (
        <TrekPageBody trek={trek} company={company} reviews={reviews} rating={rating} top={top} mainPhoto={mainPhoto}>
          {followers}
        </TrekPageBody>
      ) : (
        <>
          <TrekTop top={top} trek={null} mainPhoto={mainPhoto} />
          {followers}
        </>
      )}
    </main>
  );
};
