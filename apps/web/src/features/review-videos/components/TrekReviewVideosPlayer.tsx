"use client";

import { Icon } from "@ttn/ui/icon";
import { reviewVideoWatchUrl } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";

import { useYouTubeConsent } from "../hooks/useYouTubeConsent";
import { ReviewVideoCards } from "./ReviewVideoCards";
import { ReviewVideoStage } from "./ReviewVideoStage";

/**
 * A trek's video reviews (design: Multi-hybrid, in Travel To Nepal's look): the first plays big (by itself and muted
 * once YouTube is allowed, when it scrolls into view), the trekker's words under it; with more, "More videos"
 * follows as a row of cards and a click plays one in the big player.
 */
export const TrekReviewVideosPlayer = ({ videos }: { videos: readonly ReviewVideo[] }) => {
  const consent = useYouTubeConsent();
  const player = useReviewVideoPlayer({ count: videos.length, isExternalMediaAllowed: consent.isAllowed });
  const video = videos[player.index];
  if (!video) return null;

  return (
    <div className="flex flex-col gap-5">
      <figure className="flex flex-col gap-4">
        <ReviewVideoStage
          video={video}
          containerRef={player.containerRef}
          frameRef={player.frameRef}
          isLoaded={player.isLoaded}
          isMuted={player.isMuted}
          startsMuted={player.startsMuted}
          onPlay={player.play}
          onSoundOn={player.turnSoundOn}
          isConsentNeeded={consent.isNeeded}
          onAllow={consent.allow}
          sizes="(min-width: 1024px) 790px, 100vw"
          tone="light"
          frameClassName="rounded-xl shadow-card"
        />
        <figcaption className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
          <div className="flex min-w-0 flex-1 basis-72 flex-col gap-1.5">
            {video.quote && <blockquote className="font-display text-h3 text-ink md:text-[22px] md:leading-snug">“{video.quote}”</blockquote>}
            <p className="text-body text-text">
              <strong className="text-ink">{video.name}</strong>
              {video.country && ` · ${video.country}`}
            </p>
          </div>
          <a
            href={reviewVideoWatchUrl(video.youtubeId)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-body-sm font-bold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Watch on YouTube
            <Icon name="open_in_new" size={16} />
            <span className="sr-only">(opens a new tab)</span>
          </a>
        </figcaption>
      </figure>
      {videos.length > 1 && <ReviewVideoCards videos={videos} current={player.index} onPick={player.select} variant="trek" />}
    </div>
  );
};
