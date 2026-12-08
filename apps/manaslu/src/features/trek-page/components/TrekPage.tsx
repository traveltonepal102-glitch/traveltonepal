import { toSimilarTreks } from "@ttn/site-data/similarTreks";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { HomeAdventures } from "@/features/home/components/HomeAdventures";
import { HomeGallery } from "@/features/home/components/HomeGallery";
import { HomeGuides } from "@/features/home/components/HomeGuides";
import { HomeTitle } from "@/features/home/components/HomeTitle";
import { OtherTreks } from "@/features/home/components/OtherTreks";
import { TrekPageBody } from "@/features/home/components/TrekPageBody";
import { showsGoogleReviews } from "@/features/home/reviewsSlot";
import { routesOf } from "@/lib/routes";

import { trekPageJsonLd } from "../seo";
import { TREK_PAGE_WORDS } from "../trekPageWords";
import type { TrekPageData } from "../types";

/** One of the website's other treks at full length: the same layout as the home page's main trek, under the trek's own top. */
export const TrekPage = ({ data }: { data: TrekPageData }) => {
  const { language, top, trek, card, others, reviews, rating, company, adventures, guides } = data;
  const words = TREK_PAGE_WORDS[language];

  return (
    <main id="main">
      <JsonLd data={trekPageJsonLd(data)} />
      <section aria-label={words.topLabel} className="wrap flex flex-col gap-5 pt-7">
        <Breadcrumbs items={[{ label: words.home, href: routesOf(language).home }, { label: trek.name }]} />
        <HomeTitle top={top} trek={trek} rating={rating} hasReviews={showsGoogleReviews(trek, reviews)} />
        <HomeGallery photos={trek.photos} title={trek.name} />
      </section>
      <TrekPageBody trek={trek} company={company} reviews={reviews} rating={rating}>
        <OtherTreks current={card} treks={toSimilarTreks(others, trek.similar.mainSlugs)} eyebrow={words.othersEyebrow} title={trek.similar.heading || words.othersTitle} intro={trek.similar.intro} />
        <HomeAdventures section={adventures} />
        <HomeGuides guides={guides} />
      </TrekPageBody>
    </main>
  );
};
