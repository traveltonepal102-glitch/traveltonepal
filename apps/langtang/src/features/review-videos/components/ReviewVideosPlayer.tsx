"use client";

import { reviewVideoWatchUrl } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { saveConsent } from "@ttn/site-data/consentStore";
import { useReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useConsent } from "@/features/consent/useConsent";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_VIDEO_PLAYER_WORDS } from "../words/reviewVideoWords";
import { ReviewVideoList } from "./ReviewVideoList";
import { ReviewVideoStage } from "./ReviewVideoStage";

/**
 * The video reviews (design: Review videos): the first plays big (by itself and muted once YouTube is allowed, when it
 * scrolls into view), with the trekker's words under it; with more, the others follow as a row and a click plays one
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

  return (
    <div className="flex flex-col gap-4">
      <figure className="m-0 flex flex-col gap-4">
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
        <figcaption className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
          <div className="flex min-w-0 flex-1 basis-72 flex-col gap-1.5">
            {video.quote && <blockquote className="m-0 font-display text-xl leading-snug font-bold">“{video.quote}”</blockquote>}
            <p className="text-[15px] text-muted">
              <strong className="text-ink">{video.name}</strong>
              {video.country && ` · ${video.country}`}
            </p>
          </div>
          <a
            href={reviewVideoWatchUrl(video.youtubeId)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-glacier-deep no-underline hover:underline"
          >
            {words.watchOnYouTube}
            <TrailIcon name="external" size={15} />
            <span className="sr-only">{words.newTab}</span>
          </a>
        </figcaption>
      </figure>
      {videos.length > 1 && <ReviewVideoList videos={videos} current={player.index} onPick={player.select} />}
    </div>
  );
};
