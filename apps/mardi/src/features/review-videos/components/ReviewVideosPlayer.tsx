"use client";

import { saveConsent } from "@ttn/site-data/consentStore";
import { reviewVideoWatchUrl } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";

import { buttonClass } from "@/components/ui/buttonStyles";
import { useConsent } from "@/features/consent/useConsent";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_VIDEO_PLAYER_WORDS } from "../words/reviewVideoWords";
import { ReviewVideoList } from "./ReviewVideoList";
import { ReviewVideoStage } from "./ReviewVideoStage";

/**
 * The video reviews as one card (the site's `card`): the first video plays big (by itself and muted once YouTube is
 * allowed, when it scrolls into view), with the trekker's words and "Watch on YouTube" under it; with more, the others
 * follow as a row and a click plays one in the big player.
 */
export const ReviewVideosPlayer = ({ videos }: { videos: readonly ReviewVideo[] }) => {
  const words = useWords(REVIEW_VIDEO_PLAYER_WORDS);
  const consent = useConsent();
  const player = useReviewVideoPlayer({ count: videos.length, isExternalMediaAllowed: consent?.externalMedia === true });
  const video = videos[player.index];
  if (!video) return null;

  // A choice made here is the visitor's own: it allows YouTube and keeps their analytics choice as it was.
  const allowYouTube = () => saveConsent({ analytics: consent?.analytics ?? false, externalMedia: true });

  return (
    <div className="card mt-3.5 overflow-hidden">
      <figure className="m-0">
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
        <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 p-4 sm:p-5">
          <div className="flex min-w-0 flex-1 basis-64 flex-col gap-1">
            {video.quote && <blockquote className="m-0 text-h3 font-semibold text-night">{words.quote(video.quote)}</blockquote>}
            <p className="m-0 text-small text-muted">
              <strong className="font-bold text-night">{video.name}</strong>
              {video.country && ` · ${video.country}`}
            </p>
          </div>
          <a href={reviewVideoWatchUrl(video.youtubeId)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "small")}>
            {words.watchOnYouTube}
            <span className="sr-only">{words.newTab}</span>
          </a>
        </figcaption>
      </figure>
      {videos.length > 1 && <ReviewVideoList videos={videos} current={player.index} onPick={player.select} />}
    </div>
  );
};
