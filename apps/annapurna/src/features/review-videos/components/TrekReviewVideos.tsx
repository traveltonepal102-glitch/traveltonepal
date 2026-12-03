import type { ReviewVideo } from "@ttn/site-data/reviewVideos";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";

import { REVIEW_VIDEOS_WORDS } from "../words/reviewVideoWords";
import { ReviewVideosPlayer } from "./ReviewVideosPlayer";

/**
 * "Unsere Trekker erzählen": the trek's video reviews from its editor, just above the Google reviews (they share the
 * reviews' place in the trek's order, even when the trek hides its Google reviews). Left out while the trek has none.
 */
export const TrekReviewVideos = async ({ videos }: { videos: readonly ReviewVideo[] }) => {
  if (videos.length === 0) return null;
  const words = await localWords(REVIEW_VIDEOS_WORDS);

  return (
    <section aria-labelledby="review-videos-h" id="video-reviews" className="flex flex-col gap-5">
      <SectionHeading id="review-videos-h" eyebrow={words.eyebrow} title={words.title}>
        <p>{words.intro}</p>
      </SectionHeading>
      <ReviewVideosPlayer videos={videos} />
    </section>
  );
};
