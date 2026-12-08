"use client";

import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useRef } from "react";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_VIDEO_PLAYER_WORDS } from "../words/reviewVideoPlayerWords";

type ReviewVideoListProps = {
  videos: readonly ReviewVideo[];
  /** The video in the big player. */
  current: number;
  onPick: (index: number) => void;
};

const ARROW =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-solid border-charcoal bg-transparent text-charcoal transition-colors hover:border-rhodo hover:bg-rhodo hover:text-white motion-reduce:transition-none max-sm:hidden";

/**
 * "More videos": every video as a card in a row that scrolls sideways (swipe on a phone, arrows beside the label); a
 * card plays its video in the big player above. Four cards across the band, three when it is narrower.
 */
export const ReviewVideoList = ({ videos, current, onPick }: ReviewVideoListProps) => {
  const words = useWords(REVIEW_VIDEO_PLAYER_WORDS);
  const listRef = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) => listRef.current?.scrollBy({ left: direction * listRef.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className="@container flex flex-col gap-3 border-0 border-t border-solid border-line pt-5">
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow eyebrow-peak m-0">{words.upNext}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label={words.previous} className={ARROW}>
            <TrailIcon name="chevron" size={20} className="rotate-90" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label={words.next} className={ARROW}>
            <TrailIcon name="chevron" size={20} className="-rotate-90" />
          </button>
        </div>
      </div>
      <ul ref={listRef} className="m-0 flex list-none snap-x snap-mandatory gap-3.5 overflow-x-auto p-1 [scrollbar-width:none]">
        {videos.map((video, index) => {
          const isCurrent = index === current;
          return (
            <li key={video.id} className="w-[46%] flex-none snap-start @lg:w-[calc((100%-28px)/3)] @3xl:w-[calc((100%-42px)/4)]">
              <button
                type="button"
                onClick={() => onPick(index)}
                aria-label={words.pick(index + 1, video.name)}
                aria-current={isCurrent || undefined}
                className="group flex w-full cursor-pointer flex-col gap-2 border-0 bg-transparent p-0 text-left text-charcoal"
              >
                <span className={`relative block aspect-video overflow-hidden rounded-lg bg-charcoal ${isCurrent ? "outline-[2.5px] outline-offset-2 outline-rhodo outline-solid" : ""}`}>
                  <SiteImage image={video.cover} sizes="(min-width: 1280px) 300px, (min-width: 768px) 25vw, 46vw" className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
                  {isCurrent ? (
                    <span className="absolute bottom-2 left-2 rounded bg-rhodo px-2.5 py-0.5 text-xs leading-4.5 font-semibold text-white">{words.playing}</span>
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center bg-charcoal/25">
                      <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-rhodo shadow-card">
                        <TrailIcon name="play" size={18} className="translate-x-px fill-current" />
                      </span>
                    </span>
                  )}
                </span>
                <span className="flex flex-col">
                  <span className="text-[15px] leading-5 font-semibold">{video.name}</span>
                  {video.country && <span className="text-sm leading-5 text-muted">{video.country}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
