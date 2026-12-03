"use client";

import { reviewVideoEmbedUrl } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import type { ReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";
import type { RefObject } from "react";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_VIDEO_PLAYER_WORDS } from "../words/reviewVideoWords";

type ReviewVideoStageProps = Pick<ReviewVideoPlayer, "isLoaded" | "isMuted" | "startsMuted"> & {
  video: ReviewVideo;
  containerRef: (box: HTMLElement | null) => void;
  frameRef: RefObject<HTMLIFrameElement | null>;
  onPlay: () => void;
  onSoundOn: () => void;
  /** Whether the visitor still has to allow YouTube (the cover then says so and offers it). */
  isConsentNeeded: boolean;
  onAllow: () => void;
};

/**
 * The big player (16:9, the brand's 28px corners): the YouTube frame once it plays, muted with "Ton einschalten" when
 * it started by itself; before that the cover photo under a navy veil with an ocean play button, so nothing loads
 * from YouTube.
 */
export const ReviewVideoStage = ({ video, containerRef, frameRef, isLoaded, isMuted, startsMuted, onPlay, onSoundOn, isConsentNeeded, onAllow }: ReviewVideoStageProps) => {
  const words = useWords(REVIEW_VIDEO_PLAYER_WORDS);
  const label = video.title || video.name;

  return (
    <div ref={containerRef} className="relative aspect-video overflow-hidden rounded-[28px] bg-night shadow-raised max-sm:rounded-[20px]">
      {isLoaded ? (
        <>
          <iframe
            key={`${video.youtubeId}-${startsMuted}`}
            ref={frameRef}
            src={reviewVideoEmbedUrl(video.youtubeId, { isMuted: startsMuted })}
            title={words.player(label)}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full border-0"
          />
          {isMuted && (
            <button
              type="button"
              onClick={onSoundOn}
              className="absolute bottom-16 left-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-0 bg-snow px-4.5 text-[15px] font-semibold text-ocean shadow-raised hover:bg-ice max-sm:top-1/2 max-sm:bottom-auto max-sm:left-1/2 max-sm:-translate-1/2 max-sm:px-3.5 max-sm:text-sm"
            >
              <TrailIcon name="sound-off" size={20} />
              {words.soundOn}
            </button>
          )}
        </>
      ) : (
        <>
          <SiteImage image={{ ...video.cover, alt: "" }} sizes="(min-width: 1280px) 860px, (min-width: 1024px) 66vw, 94vw" className="object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-t from-night/85 via-ink/50 to-ink/25 p-5 text-center">
            <button
              type="button"
              onClick={onPlay}
              aria-label={words.playLabel(video.name)}
              className="inline-flex size-20 cursor-pointer items-center justify-center rounded-full border-0 bg-ocean text-snow shadow-[0_0_0_10px_rgb(255_255_255/0.18)] transition-colors hover:bg-ocean-deep max-sm:size-16"
            >
              <TrailIcon name="play" size={32} className="fill-current" />
            </button>
            <p className="m-0 font-display text-lg font-semibold text-snow max-sm:text-[15px]">{words.play}</p>
            {isConsentNeeded && (
              <p className="m-0 max-w-110 text-[13px] leading-[1.45] text-on-ocean-muted max-sm:hidden">
                {words.consentNote}{" "}
                <button type="button" onClick={onAllow} className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-snow underline hover:text-ice-strong">
                  {words.allow}
                </button>{" "}
                {words.allowAfter}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};
