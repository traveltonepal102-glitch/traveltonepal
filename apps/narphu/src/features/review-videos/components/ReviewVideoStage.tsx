"use client";

import { reviewVideoEmbedUrl } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import type { ReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";
import type { RefObject } from "react";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_VIDEO_PLAYER_WORDS } from "../words/reviewVideoPlayerWords";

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
 * The big player: the YouTube frame once it plays, muted with "Turn sound on" when it started by itself; before that
 * the cover photo under a dark veil with a play button, so nothing loads from YouTube.
 */
export const ReviewVideoStage = ({ video, containerRef, frameRef, isLoaded, isMuted, startsMuted, onPlay, onSoundOn, isConsentNeeded, onAllow }: ReviewVideoStageProps) => {
  const words = useWords(REVIEW_VIDEO_PLAYER_WORDS);
  const label = video.title || video.name;

  return (
    <div ref={containerRef} className="relative aspect-video overflow-hidden rounded-[22px] bg-ink shadow-card">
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
              className="absolute bottom-16 left-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-0 bg-snow px-4.5 font-semibold text-maroon shadow-raised hover:bg-cream max-sm:top-1/2 max-sm:bottom-auto max-sm:left-1/2 max-sm:-translate-1/2 max-sm:px-3.5 max-sm:text-[15px]"
            >
              <TrailIcon name="sound-off" size={20} />
              {words.soundOn}
            </button>
          )}
        </>
      ) : (
        <>
          <SiteImage image={{ ...video.cover, alt: "" }} sizes="(min-width: 1280px) 860px, (min-width: 1024px) 66vw, 94vw" className="object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-t from-ink/80 via-ink/45 to-ink/25 p-5 text-center">
            <button
              type="button"
              onClick={onPlay}
              aria-label={words.playLabel(video.name)}
              className="inline-flex size-20 cursor-pointer items-center justify-center rounded-full border-0 bg-saffron text-ink shadow-[0_0_0_10px_rgb(255_255_255/0.2)] transition-[transform,background-color] hover:scale-105 hover:bg-saffron-deep motion-reduce:transition-none max-sm:size-16"
            >
              <TrailIcon name="play" size={32} className="translate-x-0.5 fill-current" />
            </button>
            <p className="font-semibold text-snow max-sm:text-[15px]">{words.play}</p>
            {isConsentNeeded && (
              <p className="max-w-110 text-sm leading-5 text-paper/85 max-sm:hidden">
                {words.consentNote}{" "}
                <button type="button" onClick={onAllow} className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-saffron-light underline">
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
