"use client";

import type { SiteImageSource } from "@ttn/site-data/images";
import { useEffect, useRef } from "react";

import { SiteImage } from "@/components/ui/SiteImage";
import { useWords } from "@/lib/i18n/useWords";

import { PHOTO_VIEWER_WORDS } from "./photoViewerWords";

type ViewerThumbnailsProps = {
  photos: readonly SiteImageSource[];
  currentIndex: number;
  onSelect: (index: number) => void;
};

/** Strip of thumbnails under the viewer; the current one is outlined and kept in view. */
export const ViewerThumbnails = ({ photos, currentIndex, onSelect }: ViewerThumbnailsProps) => {
  const words = useWords(PHOTO_VIEWER_WORDS);
  const stripRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const current = stripRef.current?.children[currentIndex];
    current?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [currentIndex]);

  return (
    <ul
      ref={stripRef}
      className="relative m-0 flex flex-none list-none snap-x snap-proximity justify-center-safe gap-2.5 overflow-x-auto px-5 pt-4 pb-5.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {photos.map((photo, index) => {
        const isCurrent = index === currentIndex;
        return (
          <li key={photo.src} className="flex-none snap-center">
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-label={words.showPhoto(index + 1, photo.alt)}
              aria-current={isCurrent || undefined}
              className={`relative block h-15.5 w-23 cursor-pointer overflow-hidden rounded-lg border-2 border-solid bg-snow/10 p-0 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow max-[640px]:h-12 max-[640px]:w-18 ${
                isCurrent ? "border-snow opacity-100" : "border-transparent opacity-55 hover:opacity-80"
              }`}
            >
              <SiteImage image={{ ...photo, alt: "" }} sizes="92px" className="object-cover" />
            </button>
          </li>
        );
      })}
    </ul>
  );
};
