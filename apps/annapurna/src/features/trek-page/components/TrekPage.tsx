import { toSimilarTreks } from "@ttn/site-data/similarTreks";

import { JsonLd } from "@/components/shared/JsonLd";
import { HomeAdventures } from "@/features/home/components/HomeAdventures";
import { HomeGuides } from "@/features/home/components/HomeGuides";
import { OtherTreks } from "@/features/home/components/OtherTreks";
import { TrekPageBody } from "@/features/home/components/TrekPageBody";
import { TrekTop } from "@/features/home/components/TrekTop";
import { hasGoogleReviews } from "@/features/home/reviewsPlace";
import { routesOf } from "@/lib/routes";

import { OWN_TREK_PAGE_WORDS } from "../ownTrekPageWords";
import { trekPageJsonLd } from "../seo";
import type { TrekPageData } from "../types";

/** One of the website's other treks at full length: the same layout as the home page's main trek, under the trek's own top. */
export const TrekPage = ({ data }: { data: TrekPageData }) => {
  const { language, top, trek, card, others, reviews, rating, company, adventures, guides } = data;
  const words = OWN_TREK_PAGE_WORDS[language];

  return (
    <main id="main">
      <JsonLd data={trekPageJsonLd(data)} />
      <TrekTop
        breadcrumbs={[{ label: words.home, href: routesOf(language).home }, { label: trek.name }]}
        top={top}
        trek={trek}
        rating={rating}
        hasReviews={hasGoogleReviews(trek, reviews)}
      />
      <TrekPageBody trek={trek} company={company} reviews={reviews} rating={rating}>
        <OtherTreks current={card} treks={toSimilarTreks(others, trek.similar.mainSlugs)} eyebrow={words.othersEyebrow} title={trek.similar.heading || words.othersTitle} intro={trek.similar.intro} />
        <HomeAdventures section={adventures} />
        <HomeGuides guides={guides} />
      </TrekPageBody>
    </main>
  );
};
