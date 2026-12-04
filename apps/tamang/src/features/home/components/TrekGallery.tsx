"use client";

import type { SiteImageSource } from "@ttn/site-data/images";
import { useState } from "react";

import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { outlineButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { useWords } from "@/lib/i18n/useWords";

import { GALLERY_WORDS } from "../words/clientWords";
import { GALLERY_ID } from "./sectionIds";

const TILES = 3;

type TrekGalleryProps = {
  /** Every photo of the page, the hero's first: "View all" opens them all. */
  photos: readonly SiteImageSource[];
  title: string;
};

/**
 * The gallery (design: Main, "Gallery"): three photos, the first large over two columns and two rows, the third
 * "+N more photos" when there are more, and "View all N photos"; each opens the full-screen viewer. The hero shows the
 * first photo, so the tiles start with the second when there are enough. Left out with fewer than two photos.
 */
export const TrekGallery = ({ photos, title }: TrekGalleryProps) => {
  const words = useWords(GALLERY_WORDS);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const count = photos.length;
  if (count < 2) return null;
  const first = count > TILES ? 1 : 0;
  const tiles = photos.slice(first, first + TILES);
  const more = count - first - TILES;

  return (
    <section id={GALLERY_ID} aria-labelledby="gallery-h" className="flex flex-col gap-4.5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-2.5">
          <p className="eyebrow">{words.label}</p>
          <h2 id="gallery-h">{words.heading}</h2>
        </div>
        <span className="text-sm text-muted">{words.count(count)}</span>
      </div>
      <ul className="m-0 grid list-none auto-rows-[200px] grid-cols-3 gap-2 p-0 max-[799px]:auto-rows-[150px] max-[799px]:grid-cols-2">
        {tiles.map((photo, index) => {
          const caption = photo.caption || photo.alt;
          const showsMore = index === TILES - 1 && more > 0;
          return (
            <li key={photo.src} className={index === 0 ? "col-span-2 row-span-2" : undefined}>
              <button type="button" onClick={() => setViewerIndex(first + index)} aria-label={words.open(caption)} className="relative block size-full cursor-pointer overflow-hidden rounded-sm border-0 bg-night p-0 font-[inherit]">
                <SiteImage image={photo} sizes={index === 0 ? "(min-width: 1240px) 560px, (min-width: 800px) 56vw, 100vw" : "(min-width: 1240px) 280px, (min-width: 800px) 28vw, 50vw"} className="object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-night/80 px-3 pt-5.5 pb-2.5 text-left text-sm font-semibold text-on-night">
                  <span className="line-clamp-2">{caption}</span>
                </span>
                {showsMore && (
                  <span aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-night/60 text-on-night">
                    <span className="font-display text-[32px] leading-none font-semibold">+{more}</span>
                    <span className="text-sm">{words.more}</span>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => setViewerIndex(0)} className={`${outlineButton} min-h-11 self-end`}>
        {words.allPhotos(count)}
      </button>
      <PhotoViewer photos={photos} title={title} index={viewerIndex} onIndexChange={setViewerIndex} />
    </section>
  );
};
