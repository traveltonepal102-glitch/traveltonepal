import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { HomeAdventures } from "@/features/home/components/HomeAdventures";
import { OtherTreks } from "@/features/home/components/OtherTreks";
import { TrekHero } from "@/features/home/components/TrekHero";
import { TrekPageBody } from "@/features/home/components/TrekPageBody";
import { ROUTES } from "@/lib/routes";

import { trekPageJsonLd } from "../seo";
import type { TrekPageData } from "../types";

/** One of the website's other treks at full length: the same layout as the home page's main trek, under the trek's own top and its breadcrumbs. */
export const TrekPage = ({ data }: { data: TrekPageData }) => {
  const { top, trek, others, reviews, rating, company, adventures, guides } = data;

  return (
    <main id="main">
      <JsonLd data={trekPageJsonLd(data)} />
      <TrekPageBody
        trek={trek}
        company={company}
        reviews={reviews}
        rating={rating}
        guides={guides}
        top={<TrekHero top={top} trek={trek} photo={trek.photos[0]} before={<Breadcrumbs items={[{ label: "Home", href: ROUTES.home }, { label: trek.name }]} isOnDark />} />}
      >
        <OtherTreks treks={others} />
        <HomeAdventures section={adventures} />
      </TrekPageBody>
    </main>
  );
};
