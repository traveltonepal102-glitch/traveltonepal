import { TripHeading } from "@/features/home/components/TripHeading";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { getTrekReviewVideos } from "../services/reviewVideosRepository";
import { REVIEW_VIDEOS_WORDS } from "../words/reviewVideoWords";
import { ReviewVideosPlayer } from "./ReviewVideosPlayer";

/**
 * "Hear it from our guests" (design: Review videos, in the trek page's card language): the trek's video reviews from its editor, above the Google
 * reviews (`anchorId`: the section menu's "Reviews" lands here when Google's are not shown). Left out while the trek has none.
 */
export const TrekReviewVideos = async ({ trekSlug, anchorId }: { trekSlug: string; anchorId: string }) => {
  const videos = await getTrekReviewVideos(trekSlug);
  if (videos.length === 0) return null;
  const words = REVIEW_VIDEOS_WORDS[await currentLanguage()];

  return (
    <section aria-labelledby="review-videos-h" id={anchorId} className="card flex flex-col gap-5">
      <TripHeading id="review-videos-h" eyebrow={words.eyebrow} title={words.title}>
        <p className="mt-2.5 text-sm text-muted">{words.intro}</p>
      </TripHeading>
      <ReviewVideosPlayer videos={videos} />
    </section>
  );
};
