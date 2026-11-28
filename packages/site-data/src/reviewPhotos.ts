import { coverImage } from "./images";
import type { SiteImageSource } from "./images";
import { readCoverPhoto } from "./trekPageJson";

/**
 * The photos a reviewer posted with their review (web_reviews.photos, added in the admin's review editor), in order, as
 * SiteImageSources; a broken item is left out, and a website reading a view from before 2026-11-28 gets none.
 */
export const readReviewPhotos = (value: unknown, photosBaseUrl: string, reviewerName: string): SiteImageSource[] =>
  (Array.isArray(value) ? value : []).flatMap((item: unknown) => {
    const photo = readCoverPhoto(item);
    return (photo && coverImage(photo, photosBaseUrl, `Photo from ${reviewerName}'s review`)) || [];
  });
