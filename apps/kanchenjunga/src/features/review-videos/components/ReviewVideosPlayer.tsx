"use client";

import { saveConsent } from "@ttn/site-data/consentStore";
import { reviewVideoWatchUrl } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";
import type { ReactNode } from "react";

import { quietButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useConsent } from "@/features/consent/useConsent";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_VIDEO_PLAYER_WORDS } from "../words/reviewVideoPlayerWords";
import { ReviewVideoList } from "./ReviewVideoList";
import { ReviewVideoStage } from "./ReviewVideoStage";

type ReviewVideosPlayerProps = {
  videos: readonly ReviewVideo[];
  /** The section's heading, on the left beside the player (as the reviews band's rating is beside its reviews). */
  heading: ReactNode;
};

/**
 * The video reviews: the heading beside the big player (the first plays by itself and muted once YouTube is allowed,
 * when it scrolls into view), the trekker's words under it; with more, the others follow as a row as wide as the band
 * and a click plays one in the big player.
 */
export const ReviewVideosPlayer = ({ videos, heading }: ReviewVideosPlayerProps) => {
  const words = useWords(REVIEW_VIDEO_PLAYER_WORDS);
  const consent = useConsent();
  const player = useReviewVideoPlayer({ count: videos.length, isExternalMediaAllowed: consent?.externalMedia === true });
  const video = videos[player.index];
  if (!video) return null;

  // A choice made here is the visitor's own: it allows YouTube and keeps their analytics choice as it was.
  const allowYouTube = () => saveConsent({ analytics: consent?.analytics ?? false, externalMedia: true });

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-x-12 gap-y-6">
        <div className="flex-[1_1_300px]">{heading}</div>
        <figure className="m-0 flex min-w-0 flex-[2.4_1_640px] flex-col gap-5">
          <ReviewVideoStage
            video={video}
            containerRef={player.containerRef}
            frameRef={player.frameRef}
            isLoaded={player.isLoaded}
            isMuted={player.isMuted}
            startsMuted={player.startsMuted}
            onPlay={player.play}
            onSoundOn={player.turnSoundOn}
            isConsentNeeded={consent !== undefined && !consent?.externalMedia}
            onAllow={allowYouTube}
          />
          <figcaption className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <div className="flex min-w-0 flex-1 basis-72 gap-3">
              <span aria-hidden="true" className="h-7 flex-none text-5xl leading-none font-semibold text-rhodo">
                “
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                {video.quote && <blockquote className="m-0 text-xl leading-7.5 font-medium text-charcoal">{video.quote}</blockquote>}
                <p className="m-0 text-[15px] leading-5.5 text-muted">
                  <strong className="font-semibold text-charcoal">{video.name}</strong>
                  {video.country && ` · ${video.country}`}
                </p>
              </div>
            </div>
            <a href={reviewVideoWatchUrl(video.youtubeId)} target="_blank" rel="noopener noreferrer" className={quietButton}>
              {words.watchOnYouTube}
              <TrailIcon name="external" size={16} />
              <span className="sr-only">{words.newTab}</span>
            </a>
          </figcaption>
        </figure>
      </div>
      {videos.length > 1 && <ReviewVideoList videos={videos} current={player.index} onPick={player.select} />}
    </div>
  );
};
