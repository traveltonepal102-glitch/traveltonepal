import type { ReviewVideo } from "@ttn/site-data/reviewVideos";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";

import { REVIEW_VIDEOS_WORDS } from "../words/reviewVideosWords";
import { ReviewVideosPlayer } from "./ReviewVideosPlayer";

/**
 * "Hear it from our trekkers": the trek's video reviews from its editor, just above the Google reviews (in their slot of
 * the trek's section order). Left out while the trek has none.
 */
export const TrekReviewVideos = async ({ videos }: { videos: readonly ReviewVideo[] }) => {
  if (videos.length === 0) return null;
  const words = await localWords(REVIEW_VIDEOS_WORDS);

  return (
    <section aria-labelledby="review-videos-h" id="video-reviews" className="flex flex-col gap-5">
      <SectionHeading id="review-videos-h" eyebrow={words.eyebrow} title={words.title}>
        <p className="max-w-160 text-muted">{words.intro}</p>
      </SectionHeading>
      <ReviewVideosPlayer videos={videos} />
    </section>
  );
};
