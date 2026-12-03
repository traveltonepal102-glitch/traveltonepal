import { SECTION } from "@/features/home/components/contentStyles";
import { localWords } from "@/lib/i18n/localWords";

import { getTrekReviewVideos } from "../services/reviewVideosRepository";
import { REVIEW_VIDEOS_WORDS } from "../words/reviewVideoWords";
import { ReviewVideosPlayer } from "./ReviewVideosPlayer";

/**
 * "Video reviews": the trek's video reviews from its editor, in the column just above the Google reviews (the same
 * slot, so they move and hide with them), as the other sections look: the uppercase heading and its line, then the
 * player card. Left out while the trek has none.
 */
export const TrekReviewVideos = async ({ trekSlug }: { trekSlug: string }) => {
  const [videos, words] = await Promise.all([getTrekReviewVideos(trekSlug), localWords(REVIEW_VIDEOS_WORDS)]);
  if (videos.length === 0) return null;

  return (
    <section aria-labelledby="review-videos-h" id="video-reviews" className={SECTION}>
      <h2 id="review-videos-h" className="section-heading">
        {words.title}
      </h2>
      <p className="m-0 mt-2 text-muted">{words.intro}</p>
      <ReviewVideosPlayer videos={videos} />
    </section>
  );
};
