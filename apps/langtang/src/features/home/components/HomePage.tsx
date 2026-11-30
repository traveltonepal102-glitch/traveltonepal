import { JsonLd } from "@/components/shared/JsonLd";
import { routesOf } from "@/lib/routes";

import { homeJsonLd } from "../homeJsonLd";
import type { HomeData } from "../types";
import { HomeAdventures } from "./HomeAdventures";
import { HomeGuides } from "./HomeGuides";
import { TrekPageBody } from "./TrekPageBody";

/**
 * The home page: the website's main trek at full length (design: canvas "Trek Langtang Website", Home, the trip-page
 * layout) under the H1 typed in Pages › Home, its photo first in the gallery. Until a main trek is published, only the
 * top and the travel guides.
 */
export const HomePage = ({ data }: { data: HomeData }) => {
  const { top, trek, otherTreks, reviews, rating, guides, company, adventures } = data;

  if (!trek) {
    return (
      <main id="main" className="wrap flex flex-col gap-10 py-[clamp(56px,8vw,96px)]">
        <div className="flex max-w-160 flex-col gap-4">
          <h1 className="text-[clamp(32px,4.4vw,46px)]! leading-[1.08]!">{top.heading}</h1>
          {top.intro && <p className="text-lead text-muted">{top.intro}</p>}
        </div>
        <HomeGuides guides={guides} />
        <HomeAdventures section={adventures} />
      </main>
    );
  }
  const photos = top.photo && !trek.photos.some((photo) => photo.src === top.photo?.src) ? [top.photo, ...trek.photos] : trek.photos;

  return (
    <main id="main">
      <JsonLd data={homeJsonLd(trek, data.seo, routesOf(data.language).home)} />
      <TrekPageBody heading={top.heading} photos={photos} trek={trek} company={company} reviews={reviews} rating={rating} guides={guides} otherTreks={otherTreks} />
      <HomeAdventures section={adventures} />
    </main>
  );
};
