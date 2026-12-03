"use client";

import { useState } from "react";

import { buttonClass } from "@/components/ui/buttonStyles";
import { useConsent } from "@/features/consent/useConsent";
import { useWords } from "@/lib/i18n/useWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

/** A YouTube video in privacy-enhanced mode. Nothing is requested from YouTube, not even the thumbnail, until the visitor presses Play or allows "External media". */
export const BlogVideo = ({ youtubeId, title }: { youtubeId: string; title: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const consent = useConsent();
  const words = useWords(BLOG_BLOCK_WORDS);
  const label = title || words.trailVideo;

  return (
    <figure className="flex flex-col gap-2">
      <div className="dark-band relative aspect-video w-full overflow-hidden rounded-xl bg-night">
        {isPlaying || consent?.externalMedia ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}${isPlaying ? "?autoplay=1" : ""}`}
            title={words.youTubeVideo(label)}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center">
            <p className="max-w-110 text-small text-on-night">
              <strong className="block font-semibold text-snow">{label}</strong>
              {words.playConnects}
            </p>
            <button type="button" onClick={() => setIsPlaying(true)} aria-label={words.playVideoLabel(label)} className={buttonClass("light", "small")}>
              {words.playVideo}
            </button>
          </div>
        )}
      </div>
      {title && <figcaption className="text-small text-muted">{title}</figcaption>}
    </figure>
  );
};
