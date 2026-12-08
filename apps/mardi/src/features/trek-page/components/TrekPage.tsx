import { toSimilarTreks } from "@ttn/site-data/similarTreks";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { HomeAdventures } from "@/features/home/components/HomeAdventures";
import { HomeGuides } from "@/features/home/components/HomeGuides";
import { OtherTreks } from "@/features/home/components/OtherTreks";
import { TrekPageBody } from "@/features/home/components/TrekPageBody";
import { WhyBookWithUs } from "@/features/home/components/WhyBookWithUs";
import { showsWhyBook } from "@/features/home/trekPageSections";
import { routesOf } from "@/lib/routes";

import { trekPageJsonLd } from "../seo";
import { TREK_PAGE_WORDS } from "../trekPageWords";
import type { TrekPageData } from "../types";

/**
 * One of the website's other treks at full length: the same layout as the home page's main trek, under its breadcrumbs
 * (Home › the trek: the website has no list of treks to put between them) with its cover as the mosaic's large photo.
 */
export const TrekPage = ({ data }: { data: TrekPageData }) => {
  const { language, top, trek, card, others, reviews, rating, company, adventures, guides } = data;

  return (
    <main id="main">
      <JsonLd data={trekPageJsonLd(data)} />
      <TrekPageBody
        trek={trek}
        company={company}
        reviews={reviews}
        rating={rating}
        top={top}
        mainPhoto={trek.photos[0]}
        before={<Breadcrumbs items={[{ label: TREK_PAGE_WORDS[language].home, href: routesOf(language).home }, { label: trek.name }]} />}
      >
        <OtherTreks current={card} treks={toSimilarTreks(others, trek.similar.mainSlugs)} title={trek.similar.heading} intro={trek.similar.intro} />
        <HomeAdventures section={adventures} />
        <HomeGuides guides={guides} />
        {showsWhyBook(trek, company.promises.length > 0) && <WhyBookWithUs company={company} />}
      </TrekPageBody>
    </main>
  );
};
