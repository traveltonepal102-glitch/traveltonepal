import type { ReviewVideo } from "@ttn/site-data/reviewVideos";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";

import { REVIEW_VIDEOS_WORDS } from "../words/reviewVideoWords";
import { ReviewVideosPlayer } from "./ReviewVideosPlayer";

/**
 * "Unsere Trekker erzählen": the trek's video reviews from its editor, as the band just above the Google reviews (laid
 * out like them: the heading on the left, the videos beside it). TrekSections leaves the band out while there are none.
 */
export const TrekReviewVideos = async ({ videos }: { videos: readonly ReviewVideo[] }) => {
  const words = await localWords(REVIEW_VIDEOS_WORDS);

  return (
    <section aria-labelledby="review-videos-h" id="video-reviews" className="flex flex-wrap gap-12">
      <div className="flex flex-[1_1_300px] flex-col gap-5">
        <SectionHeading id="review-videos-h" eyebrow={words.eyebrow} title={words.title}>
          <p className="m-0 text-[17px] leading-7">{words.intro}</p>
        </SectionHeading>
      </div>
      <div className="min-w-0 flex-[2.4_1_640px]">
        <ReviewVideosPlayer videos={videos} />
      </div>
    </section>
  );
};
