import { JsonLd } from "@/components/shared/JsonLd";
import { HomeAdventures } from "@/features/home/components/HomeAdventures";
import { TrekPageBody } from "@/features/home/components/TrekPageBody";

import { trekPageJsonLd } from "../seo";
import type { TrekPageData } from "../types";

/** One of the website's other treks at full length: the same layout as the home page's main trek, under the trek's own headline. */
export const TrekPage = ({ data }: { data: TrekPageData }) => {
  const { top, trek, others, reviews, rating, company, adventures, guides } = data;

  return (
    <main id="main">
      <JsonLd data={trekPageJsonLd(data)} />
      <TrekPageBody heading={top.heading} photos={trek.photos} trek={trek} company={company} reviews={reviews} rating={rating} guides={guides} otherTreks={others} />
      <HomeAdventures section={adventures} />
    </main>
  );
};
