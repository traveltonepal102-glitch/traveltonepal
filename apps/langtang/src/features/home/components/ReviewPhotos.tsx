"use client";

import type { SiteImageSource } from "@ttn/site-data/images";
import { useState } from "react";

import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { SiteImage } from "@/components/ui/SiteImage";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_PHOTO_WORDS } from "../words/clientWords";

/** The thumbnails a card shows; a fourth photo or more makes the last one "+N". */
const SHOWN = 4;

/**
 * The photos a reviewer posted with their review (design: under the review's words): up to four thumbnails, the last
 * one "+N" when there are more; each opens the full-screen viewer with all of them.
 */
export const ReviewPhotos = ({ photos, reviewerName }: { photos: readonly SiteImageSource[]; reviewerName: string }) => {
  const words = useWords(REVIEW_PHOTO_WORDS);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  if (photos.length === 0) return null;
  const hasMore = photos.length > SHOWN;

  return (
    <>
      <ul aria-label={words.list(reviewerName)} className="m-0 grid list-none grid-cols-4 gap-1.5 p-0">
        {photos.slice(0, SHOWN).map((photo, index) => {
          const isMore = hasMore && index === SHOWN - 1;
          return (
            <li key={photo.src}>
              <button
                type="button"
                onClick={() => setViewerIndex(index)}
                aria-label={isMore ? words.all(photos.length, reviewerName) : words.open(index + 1, reviewerName)}
                className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-[8px] border-0 bg-sand p-0"
              >
                <SiteImage image={{ ...photo, alt: "" }} sizes="(min-width: 800px) 80px, 22vw" className="object-cover transition-transform hover:scale-105 motion-reduce:transition-none" />
                {isMore && <span className="absolute inset-0 flex items-center justify-center bg-night/60 text-[15px] font-bold text-snow">+{photos.length - (SHOWN - 1)}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <PhotoViewer photos={photos} title={words.viewerTitle(reviewerName)} index={viewerIndex} onIndexChange={setViewerIndex} />
    </>
  );
};
