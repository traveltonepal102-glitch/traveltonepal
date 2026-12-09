import type { ReactNode } from "react";

import { mosaicPhotosOf } from "../trekPageSections";
import type { HomeRating, HomeTop, HomeTrek, PlacedPhoto } from "../types";
import { HomeGallery } from "./HomeGallery";
import { HomeTitle } from "./HomeTitle";

type TrekTopProps = {
  top: HomeTop;
  trek: HomeTrek | null;
  /** The website's own Google rating, for "N reviews on Google" (null while the page shows no reviews). */
  rating?: HomeRating | null;
  /** The large photo of the mosaic: the page's LCP image. */
  mainPhoto?: PlacedPhoto;
  /** Above the mosaic on a trek's own page (its breadcrumbs); the home page has none. */
  before?: ReactNode;
};

/**
 * The top of a trek's page (design: V2Home, breadcrumbs, gallery and title row): the trek's photos as a mosaic with the
 * page's photo in the middle, then the H1 with the trek at a glance and its PDF and Share buttons. Without a trek (a
 * website still being set up), the page's photo and its words only.
 */
export const TrekTop = ({ top, trek, rating = null, mainPhoto, before }: TrekTopProps) => {
  const photos = mosaicPhotosOf(trek?.photos ?? [], mainPhoto);
  return (
    <div className="wrap pt-4">
      {before}
      {photos.length > 0 && <HomeGallery photos={photos} title={trek?.name ?? top.heading} />}
      <HomeTitle top={top} trek={trek} rating={rating} />
      {!trek && top.intro && <p className="m-0 mt-4.5 text-[17px] leading-[1.65] text-text">{top.intro}</p>}
    </div>
  );
};
