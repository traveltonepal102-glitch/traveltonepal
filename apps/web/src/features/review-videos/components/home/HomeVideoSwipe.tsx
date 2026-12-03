"use client";

import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useEffect, useRef, useState } from "react";

import { SwipeVideoCard } from "./SwipeVideoCard";

/** How much of a card must show in the row to count as the one in view (the next one only peeks in). */
const IN_VIEW = 0.6;

/**
 * The home section on phones (design: TTN-Phone): a swipe row of full cards, the next one peeking in; the card in
 * view holds the one player (it starts as the big player does), the others are covers. Dots and "1 / n" follow.
 */
export const HomeVideoSwipe = ({ videos }: { videos: readonly ReviewVideo[] }) => {
  const [inView, setInView] = useState(0);
  const rowRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const shown = entries.find((entry) => entry.isIntersecting)?.target;
        if (shown instanceof HTMLElement) setInView(Number(shown.dataset.index));
      },
      { root: row, threshold: IN_VIEW },
    );
    for (const card of row.children) observer.observe(card);
    return () => observer.disconnect();
  }, [videos.length]);

  return (
    <div className="flex flex-col gap-5">
      <ul
        ref={rowRef}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
        aria-label="Video reviews"
      >
        {videos.map((video, index) => (
          <li key={video.id} data-index={index} className="flex w-[85%] max-w-105 flex-none snap-start">
            <SwipeVideoCard video={video} isInView={index === inView} />
          </li>
        ))}
      </ul>
      {videos.length > 1 && (
        <div aria-hidden="true" className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {videos.map((video, index) => (
              <span key={video.id} className={`h-2 rounded-full ${index === inView ? "w-5.5 bg-saffron" : "w-2 bg-white/28"}`} />
            ))}
          </div>
          <p className="text-body-sm font-bold text-navy-text">
            {inView + 1} / {videos.length} · swipe
          </p>
        </div>
      )}
    </div>
  );
};
