import { JsonLd } from "@/components/shared/JsonLd";

import { homeJsonLd } from "../homeJsonLd";
import type { HomeData } from "../types";
import { HomeAdventures } from "./HomeAdventures";
import { HomeGuides } from "./HomeGuides";
import { OtherTreks } from "./OtherTreks";
import { TrekHero } from "./TrekHero";
import { TrekPageBody } from "./TrekPageBody";

/**
 * The home page: the website's main trek at full length (design: canvas "Trek Langtang Website", Home), under the top
 * typed in Pages › Home, then the website's other treks. Until a main trek is published, only the top and what else exists.
 */
export const HomePage = ({ data }: { data: HomeData }) => {
  const { top, trek, otherTreks, reviews, rating, guides, company, adventures } = data;
  const followers = (
    <>
      <OtherTreks treks={otherTreks} />
      <HomeAdventures section={adventures} />
    </>
  );

  return (
    <main id="main">
      {trek && <JsonLd data={homeJsonLd(trek, data.seo)} />}
      {trek ? (
        <TrekPageBody trek={trek} company={company} reviews={reviews} rating={rating} guides={guides} top={<TrekHero top={top} trek={trek} photo={top.photo ?? trek.photos[0]} />}>
          {followers}
        </TrekPageBody>
      ) : (
        <>
          <TrekHero top={top} trek={null} photo={top.photo} />
          <div className="bg-paper py-[clamp(56px,8vw,96px)]">
            <div className="wrap">
              <HomeGuides guides={guides} />
            </div>
          </div>
          {followers}
        </>
      )}
    </main>
  );
};
