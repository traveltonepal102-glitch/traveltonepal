"use client";

import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useRef } from "react";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_VIDEO_PLAYER_WORDS } from "../words/reviewVideoWords";

type ReviewVideoListProps = {
  videos: readonly ReviewVideo[];
  /** The video in the big player. */
  current: number;
  onPick: (index: number) => void;
};

/** The round arrow buttons beside "More videos" (the outline button's look), from 640px; a phone swipes. */
const ARROW =
  "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-solid border-control bg-snow text-night transition-colors duration-200 hover:border-forest hover:text-forest max-sm:hidden";

/**
 * "More videos", under the big player in the same card: every video as a small card in a row that scrolls sideways
 * (three across in the column, two and a bit on a phone); a card plays its video in the big player above, and the one
 * playing is outlined in forest with "Playing".
 */
export const ReviewVideoList = ({ videos, current, onPick }: ReviewVideoListProps) => {
  const words = useWords(REVIEW_VIDEO_PLAYER_WORDS);
  const listRef = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) => listRef.current?.scrollBy({ left: direction * listRef.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className="flex flex-col gap-3 border-0 border-t border-solid border-rule-soft px-4 pt-3.5 pb-4 sm:px-5">
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow m-0">{words.upNext}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label={words.previous} className={ARROW}>
            <TrailIcon name="chevron" size={18} className="rotate-90" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label={words.next} className={ARROW}>
            <TrailIcon name="chevron" size={18} className="-rotate-90" />
          </button>
        </div>
      </div>
      <ul ref={listRef} className="m-0 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto p-1 [scrollbar-width:none]">
        {videos.map((video, index) => {
          const isCurrent = index === current;
          return (
            <li key={video.id} className="w-[calc((100%-24px)/3)] flex-none snap-start max-sm:w-[44%]">
              <button
                type="button"
                onClick={() => onPick(index)}
                aria-label={words.pick(index + 1, video.name)}
                aria-current={isCurrent || undefined}
                className="group flex w-full cursor-pointer flex-col gap-2 border-0 bg-transparent p-0 text-left text-night"
              >
                <span
                  className={`relative block aspect-video overflow-hidden rounded-lg border border-solid bg-night ${isCurrent ? "border-forest outline-2 outline-offset-2 outline-forest outline-solid" : "border-rule"}`}
                >
                  <SiteImage image={{ ...video.cover, alt: "" }} sizes="(min-width: 1001px) 250px, (min-width: 640px) 31vw, 44vw" className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
                  {isCurrent ? (
                    <span className="absolute bottom-2 left-2 rounded-full bg-forest px-2.5 py-0.5 text-fine font-bold text-snow">{words.playing}</span>
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center bg-night/25">
                      <span className="inline-flex size-9 items-center justify-center rounded-full bg-snow/95 text-forest">
                        <TrailIcon name="play" size={16} className="translate-x-px fill-current" />
                      </span>
                    </span>
                  )}
                </span>
                <span className="flex flex-col">
                  <span className="text-small font-bold group-hover:text-forest">{video.name}</span>
                  {video.country && <span className="text-fine text-muted">{video.country}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
