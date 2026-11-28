"use client";

import { useState } from "react";

import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { SiteImage } from "@/components/ui/SiteImage";
import type { SiteImageSource } from "@/lib/images";

/** The thumbnails a card shows; a fourth photo or more makes the last one "+N". */
const SHOWN = 4;

type ReviewPhotosProps = { photos: readonly SiteImageSource[]; reviewer: string };

/**
 * The photos a reviewer posted with their review, under its words: up to four thumbnails, the last one "+N" when
 * there are more; each opens the full-screen viewer with all of them.
 */
export const ReviewPhotos = ({ photos, reviewer }: ReviewPhotosProps) => {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  if (photos.length === 0) return null;
  const hasMore = photos.length > SHOWN;

  return (
    <>
      <ul aria-label={`Photos from ${reviewer}'s review`} className="m-0 grid list-none grid-cols-4 gap-1.5 p-0">
        {photos.slice(0, SHOWN).map((photo, index) => {
          const isMore = hasMore && index === SHOWN - 1;
          return (
            <li key={photo.src}>
              <button
                type="button"
                onClick={() => setViewerIndex(index)}
                aria-label={isMore ? `All ${photos.length} photos from ${reviewer}'s review` : `Open photo ${index + 1} from ${reviewer}'s review`}
                className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-lg border-0 bg-brand-tint p-0"
              >
                <SiteImage image={{ ...photo, alt: "" }} sizes="(min-width: 768px) 80px, 20vw" className="object-cover transition-transform hover:scale-105 motion-reduce:transition-none" />
                {isMore && <span className="absolute inset-0 flex items-center justify-center bg-ink/60 text-body-sm font-bold text-white">+{photos.length - (SHOWN - 1)}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <PhotoViewer photos={photos} title={`${reviewer}'s review`} index={viewerIndex} onIndexChange={setViewerIndex} />
    </>
  );
};
