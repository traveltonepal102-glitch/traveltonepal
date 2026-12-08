"use client";

import type { SiteImageSource } from "@ttn/site-data/images";
import { useState } from "react";

import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { SiteImage } from "@/components/ui/SiteImage";
import { useWords } from "@/lib/i18n/useWords";

import { REVIEW_PHOTO_WORDS } from "../words/clientWords";

/** The thumbnails a card shows; the last one says "+N" when there are more. */
const SHOWN = 4;

/**
 * The photos a reviewer posted with their review, as Google shows them: a row of small square thumbnails under the
 * words. Each opens the full-screen viewer with all of them. They sit above the card's link (`z-2`), so a click on a
 * photo opens the photo, not the review.
 */
export const ReviewPhotos = ({ photos, reviewerName }: { photos: readonly SiteImageSource[]; reviewerName: string }) => {
  const words = useWords(REVIEW_PHOTO_WORDS);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  if (photos.length === 0) return null;
  const tiles = photos.slice(0, SHOWN);
  const more = photos.length - SHOWN;

  return (
    <div className="relative z-2">
      <ul aria-label={words.list(reviewerName)} className="m-0 grid max-w-90 list-none grid-cols-4 gap-1.5 p-0">
        {tiles.map((photo, index) => {
          const isLastOfMore = more > 0 && index === SHOWN - 1;
          return (
            <li key={photo.src} className="aspect-square">
              <button
                type="button"
                onClick={() => setViewerIndex(index)}
                aria-label={isLastOfMore ? words.all(photos.length, reviewerName) : words.open(index + 1, reviewerName)}
                className="relative block size-full cursor-zoom-in overflow-hidden rounded-md border-0 bg-sand p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <SiteImage image={photo} sizes="90px" className="object-cover transition-opacity hover:opacity-90 motion-reduce:transition-none" />
                {isLastOfMore && (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-night/55 text-base font-semibold text-snow">
                    +{more + 1}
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
