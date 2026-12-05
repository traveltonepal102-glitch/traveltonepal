"use client";

import type { SiteImageSource } from "@ttn/site-data/images";
import { useState } from "react";

import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_PHOTO_WORDS } from "../words/clientWords";

/** The tiles a card shows; when there are more, the last one says how many ("+2 more"). */
const SHOWN = 3;

const FULL_WIDTH = "(min-width: 1100px) 360px, (min-width: 800px) 45vw, 92vw";
const HALF_WIDTH = "(min-width: 1100px) 180px, (min-width: 800px) 23vw, 46vw";

/** The mosaic's shape by how many tiles it has: one wide photo, two side by side, or one large over two. */
const LAYOUTS = {
  1: "aspect-[16/10] grid-cols-1",
  2: "aspect-[3/2] grid-cols-2",
  3: "aspect-[6/5] grid-cols-2 grid-rows-[3fr_2fr]",
} as const;

/**
 * The photos a reviewer posted with their review, across the top of the card (design: a review card with photos): one
 * large over two small (or fewer); each tile opens the full-screen viewer with all of them (a zoom icon on hover says
 * so). With more photos than tiles, the last tile is darkened with "+N more" and opens the viewer at the first photo
 * not shown, so the hidden ones are both announced and one click away.
 */
export const ReviewPhotos = ({ photos, reviewerName }: { photos: readonly SiteImageSource[]; reviewerName: string }) => {
  const words = useWords(REVIEW_PHOTO_WORDS);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  if (photos.length === 0) return null;
  const tiles = photos.slice(0, SHOWN);
  const layout = LAYOUTS[tiles.length as keyof typeof LAYOUTS];
  const hiddenCount = photos.length - SHOWN;

  return (
    <div>
      <ul aria-label={words.list(reviewerName)} className={`m-0 grid list-none gap-0.5 p-0 ${layout}`}>
        {tiles.map((photo, index) => {
          const isWide = index === 0 && tiles.length !== 2;
          const isLastOfMore = hiddenCount > 0 && index === SHOWN - 1;
          return (
            <li key={photo.src} className={`min-h-0 ${index === 0 && tiles.length === SHOWN ? "col-span-2" : ""}`}>
              <button
                type="button"
                onClick={() => setViewerIndex(isLastOfMore ? SHOWN : index)}
                aria-label={isLastOfMore ? words.all(photos.length, reviewerName) : words.open(index + 1, reviewerName)}
                className="group relative block size-full cursor-zoom-in overflow-hidden border-0 bg-sand p-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
              >
                <SiteImage image={photo} sizes={isWide ? FULL_WIDTH : HALF_WIDTH} className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
                {isLastOfMore ? (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-night/55 font-display text-xl font-semibold text-snow transition-colors group-hover:bg-night/70 motion-reduce:transition-none">
                    {words.more(hiddenCount)}
                  </span>
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-night/30 text-snow opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                    <TrailIcon name="zoom-in" size={26} />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <PhotoViewer photos={photos} title={words.viewerTitle(reviewerName)} index={viewerIndex} onIndexChange={setViewerIndex} />
    </div>
  );
};
