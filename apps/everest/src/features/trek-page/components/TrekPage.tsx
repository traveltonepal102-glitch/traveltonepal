import { toSimilarTreks } from "@ttn/site-data/similarTreks";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { HomeAdventures } from "@/features/home/components/HomeAdventures";
import { HomeGuides } from "@/features/home/components/HomeGuides";
import { OtherTreks } from "@/features/home/components/OtherTreks";
import { TrekPageBody } from "@/features/home/components/TrekPageBody";
import { TrekTop } from "@/features/home/components/TrekTop";
import { hasGoogleReviews } from "@/features/home/reviewsPlace";
import { routesOf } from "@/lib/routes";

import { trekPageJsonLd } from "../seo";
import { TREK_PAGE_WORDS } from "../trekPageWords";
import type { TrekPageData } from "../types";

/** One of the website's other treks at full length: the same layout as the home page's main trek, under the trek's own top and its breadcrumbs. */
export const TrekPage = ({ data }: { data: TrekPageData }) => {
  const { language, top, trek, card, others, reviews, rating, company, adventures, guides } = data;
  const words = TREK_PAGE_WORDS[language];
  const hasReviews = hasGoogleReviews(trek, reviews);

  return (
    <main id="main">
      <JsonLd data={trekPageJsonLd(data)} />
      <TrekPageBody
        trek={trek}
        company={company}
        reviews={reviews}
        rating={rating}
        top={<TrekTop top={top} trek={trek} rating={rating} hasReviews={hasReviews} before={<Breadcrumbs items={[{ label: words.home, href: routesOf(language).home }, { label: trek.name }]} />} />}
      >
        <OtherTreks current={card} treks={toSimilarTreks(others, trek.similar.mainSlugs)} language={language} eyebrow={words.othersEyebrow} title={trek.similar.heading || words.othersTitle} intro={trek.similar.intro} />
        <HomeAdventures section={adventures} />
        <HomeGuides guides={guides} language={language} />
      </TrekPageBody>
    </main>
  );
};
