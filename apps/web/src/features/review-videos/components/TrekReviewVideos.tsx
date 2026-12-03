import type { ReviewVideo } from "@ttn/site-data/reviewVideos";

import { SectionHeading } from "@/features/trek-detail/components/SectionHeading";

import { TrekReviewVideosPlayer } from "./TrekReviewVideosPlayer";

type TrekReviewVideosProps = {
  videos: readonly ReviewVideo[];
  /** The section's anchor: the page's "Reviews" anchor when the trek has no written reviews under it. */
  id: string;
};

/**
 * "Hear it from our trekkers": the trek's video reviews from its editor, just above the Google reviews (in their
 * slot of the trek's section order). The page leaves it out while the trek has none.
 */
export const TrekReviewVideos = ({ videos, id }: TrekReviewVideosProps) => (
  <section id={id} aria-labelledby="trek-review-videos-title" className="flex scroll-mt-16 flex-col gap-4 pt-2">
    <SectionHeading
      id="trek-review-videos-title"
      eyebrow="Video reviews"
      title="Hear it from our trekkers"
      description="Filmed by trekkers after their trek and shown as they posted it on YouTube."
    />
    <TrekReviewVideosPlayer videos={videos} />
  </section>
);
