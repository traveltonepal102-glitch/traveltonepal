"use client";

import type { SiteImageSource } from "@ttn/site-data/images";
import { useState } from "react";

import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { PHOTO_VIEWER_WORDS } from "@/components/shared/photo-viewer/photoViewerWords";
import { SiteImage } from "@/components/ui/SiteImage";
import { useWords } from "@/lib/i18n/useWords";

type BlogGalleryProps = {
  images: readonly SiteImageSource[];
  /** The blog's title, in the viewer's top bar. */
  title: string;
};

const TILE = "relative block size-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-saffron";

/** Several photos side by side; each opens full size in the photo viewer, one at a time, as a trek's gallery does. */
export const BlogGallery = ({ images, title }: BlogGalleryProps) => {
  const words = useWords(PHOTO_VIEWER_WORDS);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {images.map((image, index) => (
          <li key={image.src} className="relative aspect-4/3 overflow-hidden rounded-xl bg-forest-tint">
            {/* The image keeps its own text: Google Images reads it, not the button's label. */}
            <button type="button" onClick={() => setViewerIndex(index)} aria-label={words.openFullSize(image.alt)} className={`${TILE} rounded-xl`}>
              <SiteImage image={image} sizes="(min-width: 1024px) 270px, 50vw" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <PhotoViewer photos={images} title={title} index={viewerIndex} onIndexChange={setViewerIndex} />
    </>
  );
};
