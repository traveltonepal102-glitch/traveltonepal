"use client";

import { reviewVideoEmbedUrl } from "@ttn/site-data/reviewVideos";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import type { ReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";
import type { RefObject } from "react";

import { SiteImage } from "@/components/ui/SiteImage";

import { PlayGlyph } from "./PlayGlyph";

type ReviewVideoStageProps = Pick<ReviewVideoPlayer, "isLoaded" | "isMuted" | "startsMuted"> & {
  video: ReviewVideo;
  containerRef: (box: HTMLElement | null) => void;
  frameRef: RefObject<HTMLIFrameElement | null>;
  onPlay: () => void;
  onSoundOn: () => void;
  /** The visitor still has to allow YouTube: the cover says so and offers it. */
  isConsentNeeded: boolean;
  onAllow: () => void;
  /** How wide the cover shows, for the browser's choice of photo size. */
  sizes: string;
  /** The ground under the player: on phones the YouTube note sits below the video, on it. */
  tone: "light" | "dark";
  /** The video box's rounding and shadow (none inside a card that clips it). */
  frameClassName?: string;
  /** Extra room around the note below the video on phones (e.g. a card's padding). */
  noteClassName?: string;
};

/** Lucide's "volume-x", as in the design (the icon sprite has no sound icons). */
const SoundOffGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4V5z" />
    <path d="m22 9-6 6M16 9l6 6" />
  </svg>
);

/**
 * The big player of a video reviews section: the YouTube frame once it plays (muted with "Turn sound on" when it
 * started by itself), before that the cover photo with a play button, so nothing loads from YouTube. Until YouTube
 * is allowed a one-line note offers it: over the cover from `sm`, below the video on phones (no room over it).
 */
export const ReviewVideoStage = (props: ReviewVideoStageProps) => {
  const { video, containerRef, frameRef, isLoaded, isMuted, startsMuted, onPlay, onSoundOn, isConsentNeeded, onAllow, sizes, tone } = props;
  const label = video.title || video.name;
  const noteTone = tone === "dark" ? "text-navy-text" : "text-text sm:text-navy-text";
  const allowTone = tone === "dark" ? "text-white" : "text-brand sm:text-white";

  return (
    <div ref={containerRef} className="relative">
      <div className={`relative aspect-video overflow-hidden bg-navy ${props.frameClassName ?? ""}`}>
        {isLoaded ? (
          <>
            <iframe
              key={`${video.youtubeId}-${startsMuted}`}
              ref={frameRef}
              src={reviewVideoEmbedUrl(video.youtubeId, { isMuted: startsMuted })}
              title={`Video review: ${label}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 size-full border-0"
            />
            {isMuted && (
              <button
                type="button"
                onClick={onSoundOn}
                className="absolute bottom-14 left-3 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-body font-bold text-ink shadow-popover hover:bg-brand-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-16 sm:left-4"
              >
                <SoundOffGlyph />
                Turn sound on
              </button>
            )}
          </>
        ) : (
          <>
            <SiteImage image={{ ...video.cover, alt: "" }} sizes={sizes} className="object-cover" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-navy/45 p-4 text-center">
              <button
                type="button"
                onClick={onPlay}
                aria-label={`Play ${video.name}'s video`}
                className="inline-flex size-16 cursor-pointer items-center justify-center rounded-full bg-brand text-white shadow-[0_0_0_10px_rgb(255_255_255/0.18)] hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:size-20"
              >
                <PlayGlyph size={30} />
              </button>
              <p className="text-body font-bold text-white sm:text-body-lg">Play the video</p>
            </div>
          </>
        )}
      </div>
      {isConsentNeeded && !isLoaded && (
        <p className={`mt-2.5 text-body-sm sm:absolute sm:inset-x-6 sm:bottom-4 sm:mt-0 sm:text-center ${noteTone} ${props.noteClassName ?? ""}`}>
          It plays from YouTube, which may set cookies.{" "}
          <button type="button" onClick={onAllow} className={`cursor-pointer rounded-sm font-bold underline focus-visible:outline-2 focus-visible:outline-ring ${allowTone}`}>
            Allow YouTube videos
          </button>{" "}
          and they start by themselves, without sound.
        </p>
      )}
    </div>
  );
};
