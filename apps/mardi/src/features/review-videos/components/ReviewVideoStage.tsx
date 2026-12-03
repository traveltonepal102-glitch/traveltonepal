"use client";

import { reviewVideoEmbedUrl } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import type { ReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";
import type { RefObject } from "react";

import { buttonClass } from "@/components/ui/buttonStyles";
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

/** "Turn sound on": the light pill over the video, low on the left (in the middle on a phone, above YouTube's own bar). */
const SOUND_BUTTON = `${buttonClass("light", "small")} absolute bottom-16 left-4 shadow-raised max-sm:top-1/2 max-sm:bottom-auto max-sm:left-1/2 max-sm:-translate-1/2`;

/**
 * The big player, 16:9 at the top of the card: the YouTube frame once it plays, muted with "Turn sound on" when it
 * started by itself; before that the cover photo under a night veil with the forest play button, so nothing loads from
 * YouTube.
 */
export const ReviewVideoStage = ({ video, containerRef, frameRef, isLoaded, isMuted, startsMuted, onPlay, onSoundOn, isConsentNeeded, onAllow }: ReviewVideoStageProps) => {
  const words = useWords(REVIEW_VIDEO_PLAYER_WORDS);
  const label = video.title || video.name;

  return (
    <div ref={containerRef} className="dark-band relative aspect-video overflow-hidden bg-night">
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
            <button type="button" onClick={onSoundOn} className={SOUND_BUTTON}>
              <TrailIcon name="sound-off" size={18} />
              {words.soundOn}
            </button>
          )}
        </>
      ) : (
        <>
          <SiteImage image={{ ...video.cover, alt: "" }} sizes="(min-width: 1001px) 770px, 100vw" className="object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-night/55 p-5 text-center">
            <button
              type="button"
              onClick={onPlay}
              aria-label={words.playLabel(video.name)}
              className="inline-flex size-18 cursor-pointer items-center justify-center rounded-full border-0 bg-forest text-snow shadow-[0_0_0_8px_rgb(255_255_255/0.2)] transition-colors duration-200 hover:bg-forest-deep max-sm:size-14"
            >
              <TrailIcon name="play" size={30} className="translate-x-0.5 fill-current" />
            </button>
            <p className="m-0 mt-1 text-base font-bold text-snow max-sm:text-small">{words.play}</p>
            {isConsentNeeded && (
              <p className="m-0 max-w-110 text-fine text-on-night max-sm:hidden">
                {words.consentNote}{" "}
                <button type="button" onClick={onAllow} className="cursor-pointer border-0 bg-transparent p-0 font-bold text-sun-light underline underline-offset-2 hover:text-snow">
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
