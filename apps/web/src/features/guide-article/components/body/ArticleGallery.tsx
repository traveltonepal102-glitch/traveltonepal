"use client";

import { useState } from "react";

import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { SiteImage } from "@/components/ui/SiteImage";
import type { SiteImageSource } from "@/lib/images";

type ArticleGalleryProps = {
  images: readonly SiteImageSource[];
  /** The guide's title, in the viewer's top bar. */
  title: string;
};

/**
 * "Photo gallery": the photos in a grid, two across (three from tablets); each opens full size in the photo viewer,
 * one at a time, as a trek's gallery does.
 */
export const ArticleGallery = ({ images, title }: ArticleGalleryProps) => {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  return (
    <>
      <ul aria-label="Photos" className="grid grid-cols-2 gap-2.5 md:grid-cols-3">
        {images.map((image, index) => (
          <li key={image.src} className="relative aspect-4/3 overflow-hidden rounded-lg bg-brand-tint">
            {/* The image keeps its own text: Google Images reads it, not the button's label. */}
            <button
              type="button"
              onClick={() => setViewerIndex(index)}
              aria-label={`Open photo full size: ${image.alt}`}
              className="relative block size-full cursor-zoom-in overflow-hidden rounded-lg border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            >
              <SiteImage image={image} sizes="(min-width: 768px) 220px, 50vw" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <PhotoViewer photos={images} title={title} index={viewerIndex} onIndexChange={setViewerIndex} />
    </>
  );
};
