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

const ARROW =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-[10px] border border-solid border-field bg-snow text-ink transition-colors hover:border-navy hover:bg-cloud max-sm:hidden";

/**
 * "Weitere Videos": every video as a card in a row that scrolls sideways (swipe on a phone, arrows beside the label);
 * a card plays its video in the big player above.
 */
export const ReviewVideoList = ({ videos, current, onPick }: ReviewVideoListProps) => {
  const words = useWords(REVIEW_VIDEO_PLAYER_WORDS);
  const listRef = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) => listRef.current?.scrollBy({ left: direction * listRef.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow">{words.upNext}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label={words.previous} className={ARROW}>
            <TrailIcon name="chevron" size={20} className="rotate-90" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label={words.next} className={ARROW}>
            <TrailIcon name="chevron" size={20} className="-rotate-90" />
          </button>
        </div>
      </div>
      <ul ref={listRef} className="m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto p-1 [scrollbar-width:none]">
        {videos.map((video, index) => {
          const isCurrent = index === current;
          return (
            <li key={video.id} className="w-[calc((100%-48px)/4)] flex-none snap-start max-[799px]:w-[42%] max-sm:w-[62%]">
              <button
                type="button"
                onClick={() => onPick(index)}
                aria-label={words.pick(index + 1, video.name)}
                aria-current={isCurrent || undefined}
                className={`group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[14px] border border-solid bg-snow p-0 text-left text-ink shadow-card transition-colors ${isCurrent ? "border-ember" : "border-line hover:border-navy"}`}
              >
                <span className="relative block aspect-video overflow-hidden bg-navy-deep">
                  <SiteImage image={{ ...video.cover, alt: "" }} sizes="(min-width: 800px) 200px, 62vw" className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
                  {isCurrent ? (
                    <span className="absolute bottom-2 left-2 rounded-full bg-ember px-2.5 py-0.5 text-xs font-semibold text-snow">{words.playing}</span>
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center bg-navy/25">
                      <span className="inline-flex size-10 items-center justify-center rounded-full bg-snow/95 text-ember">
                        <TrailIcon name="play" size={18} className="fill-current" />
                      </span>
                    </span>
                  )}
                </span>
                <span className="flex flex-col gap-0.5 px-3.5 pt-2.5 pb-3">
                  <span className="text-[15px] leading-5 font-semibold">{video.name}</span>
                  {video.country && <span className="text-[13px] leading-4.5 text-muted">{video.country}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
