"use client";

import { saveConsent } from "@ttn/site-data/consentStore";
import { reviewVideoWatchUrl } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";

import { quietButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useConsent } from "@/features/consent/useConsent";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_VIDEO_PLAYER_WORDS } from "../words/reviewVideoWords";
import { ReviewVideoList } from "./ReviewVideoList";
import { ReviewVideoStage } from "./ReviewVideoStage";

/**
 * The video reviews: the first plays big (by itself and muted once YouTube is allowed, when it scrolls into view), the
 * trekker's words under it behind a glacier quote mark; with more, the others follow as a row and a click plays one
 * in the big player.
 */
export const ReviewVideosPlayer = ({ videos }: { videos: readonly ReviewVideo[] }) => {
  const words = useWords(REVIEW_VIDEO_PLAYER_WORDS);
  const consent = useConsent();
  const player = useReviewVideoPlayer({ count: videos.length, isExternalMediaAllowed: consent?.externalMedia === true });
  const video = videos[player.index];
  if (!video) return null;

  // A choice made here is the visitor's own: it allows YouTube and keeps their analytics choice as it was.
  const allowYouTube = () => saveConsent({ analytics: consent?.analytics ?? false, externalMedia: true });
  const [open, close] = words.quoteMarks;

  return (
    <div className="flex flex-col gap-8">
      <figure className="m-0 flex flex-col gap-5">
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
        <figcaption className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div className="flex min-w-0 flex-1 basis-72 gap-4">
            {video.quote && (
              <span aria-hidden="true" className="h-8 flex-none font-display text-6xl leading-none font-semibold text-glacier">
                {open}
              </span>
            )}
            <div className="flex min-w-0 flex-col gap-1.5">
              {video.quote && (
                <blockquote className="m-0 font-display text-[22px] leading-7.5 font-medium text-ink">
                  {video.quote}
                  {close}
                </blockquote>
              )}
              <p className="m-0 text-[15px] leading-5.5 text-muted">
                <strong className="font-semibold text-ink">{video.name}</strong>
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
      {videos.length > 1 && <ReviewVideoList videos={videos} current={player.index} onPick={player.select} />}
    </div>
  );
};
