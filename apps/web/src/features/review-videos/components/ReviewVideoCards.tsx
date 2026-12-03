"use client";

import { Icon } from "@ttn/ui/icon";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useRef } from "react";

import { SiteImage } from "@/components/ui/SiteImage";

import { PlayGlyph } from "./PlayGlyph";

type ReviewVideoCardsProps = {
  videos: readonly ReviewVideo[];
  /** The video in the big player. */
  current: number;
  onPick: (index: number) => void;
  /** "trek": on a trek page (white, the trekker's country); "home": on the home page's navy band (the trek's name). */
  variant: "trek" | "home";
};

const LOOKS = {
  trek: {
    box: "border-t border-line pt-4",
    label: "text-text",
    arrow: "border-line-strong bg-surface text-ink hover:bg-page focus-visible:outline-ring",
    card: "w-49 text-ink focus-visible:outline-ring",
    detail: "text-text",
    title: "More videos",
  },
  home: {
    box: "",
    label: "text-navy-text",
    arrow: "border-white/40 text-white hover:bg-white/10 focus-visible:outline-white",
    card: "w-63 text-white focus-visible:outline-white",
    detail: "text-navy-text",
    title: "More trekkers",
  },
} as const;

/**
 * The section's videos as a row of cards that scrolls sideways (swipe, or the arrows beside the label on wider
 * screens); a card plays its video in the big player, and the one playing is marked.
 */
export const ReviewVideoCards = ({ videos, current, onPick, variant }: ReviewVideoCardsProps) => {
  const look = LOOKS[variant];
  const rowRef = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) => {
    const row = rowRef.current;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row?.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: smooth ? "smooth" : "auto" });
  };
  const arrow = `hidden size-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-2 sm:inline-flex ${look.arrow}`;

  return (
    <div className={`flex flex-col gap-3 ${look.box}`}>
      <div className="flex min-h-11 items-center justify-between gap-3">
        <p className={`text-eyebrow uppercase ${look.label}`}>{look.title}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous videos" className={arrow}>
            <Icon name="arrow_back" size={20} />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next videos" className={arrow}>
            <Icon name="arrow_forward" size={20} />
          </button>
        </div>
      </div>
      <ul ref={rowRef} className="m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto p-1.5 scrollbar-none [&::-webkit-scrollbar]:hidden">
        {videos.map((video, index) => {
          const isCurrent = index === current;
          const detail = variant === "home" ? video.trekName : video.country;
          return (
            <li key={video.id} className="flex-none snap-start">
              <button
                type="button"
                onClick={() => onPick(index)}
                aria-label={`Play video ${index + 1}: ${video.name}`}
                aria-current={isCurrent || undefined}
                className={`group flex cursor-pointer flex-col gap-2 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 ${look.card}`}
              >
                <span className={`relative block aspect-video overflow-hidden rounded-lg bg-navy ${isCurrent ? "outline-2 outline-offset-3 outline-saffron" : ""}`}>
                  <SiteImage
                    image={{ ...video.cover, alt: "" }}
                    sizes={variant === "home" ? "252px" : "196px"}
                    className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  {isCurrent ? (
                    <span className="absolute bottom-2 left-2 rounded-full bg-saffron px-2.5 py-0.5 text-xs font-bold text-navy">Playing</span>
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center bg-navy/30">
                      <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-brand">
                        <PlayGlyph size={18} />
                      </span>
                    </span>
                  )}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-body leading-tight font-bold">{video.name}</span>
                  {detail && <span className={`text-body-sm leading-snug ${look.detail}`}>{detail}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
