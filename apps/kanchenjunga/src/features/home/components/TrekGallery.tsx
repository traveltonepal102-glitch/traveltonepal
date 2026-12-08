"use client";

import type { SiteImageSource } from "@ttn/site-data/images";
import { useState } from "react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { outlineButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { galleryTiles, SHOWN_TILES } from "../galleryTiles";
import { GALLERY_WORDS } from "../words/clientWords";

const tileSizes = (isWide: boolean) => (isWide ? "(min-width: 640px) 620px, 100vw" : "(min-width: 640px) 300px, 50vw");

type TrekGalleryProps = { photos: readonly SiteImageSource[]; title: string };

/**
 * "What you will see on the way" (design: the gallery): the trek's photos as seven tiles, each opening full size in the
 * viewer; with more photos the last tile is darkened with "+N photos" and opens the first one not shown, and "View all"
 * opens the viewer at the start. Every tile keeps its photo's own alt text, which Google Images reads.
 */
export const TrekGallery = ({ photos, title }: TrekGalleryProps) => {
  const words = useWords(GALLERY_WORDS);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const layout = galleryTiles(photos.length);
  const tiles = photos.slice(0, layout.length);
  const hidden = photos.length - tiles.length;

  return (
    <section aria-labelledby="gallery-h" id="gallery" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <SectionHeading id="gallery-h" eyebrow={words.eyebrow} title={words.title} />
        {photos.length > 1 && (
          <button type="button" onClick={() => setViewerIndex(0)} className={`${outlineButton} cursor-pointer border-charcoal font-[inherit] text-base text-charcoal`}>
            <TrailIcon name="grid" size={20} />
            {words.viewAll(photos.length)}
          </button>
        )}
      </div>
      <ul className="m-0 grid list-none auto-rows-[120px] grid-cols-2 gap-2.5 p-0 sm:auto-rows-[150px] sm:gap-3 lg:auto-rows-[185px] sm:grid-cols-4">
        {tiles.map((photo, index) => {
          const isMore = index === SHOWN_TILES - 1 && hidden > 0;
          const { className, isWide } = layout[index];
          return (
            <li key={photo.src} className={`relative overflow-hidden rounded-lg bg-charcoal ${className}`}>
              <button
                type="button"
                onClick={() => setViewerIndex(isMore ? SHOWN_TILES : index)}
                aria-label={isMore ? words.openAll(photos.length) : words.openPhoto(photo.alt)}
                className="group absolute inset-0 block size-full cursor-zoom-in border-0 bg-transparent p-0 font-[inherit] text-white focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-white"
              >
                <SiteImage image={photo} sizes={tileSizes(isWide)} className="object-cover transition-transform duration-400 group-hover:scale-104 motion-reduce:transition-none" />
                {photo.caption && !isMore && <span className="absolute bottom-3 left-3 max-w-[85%] truncate rounded-xs bg-charcoal/75 px-2.5 py-1.5 text-[13px] leading-4 font-semibold">{photo.caption}</span>}
                {isMore && (
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-charcoal/70">
                    <TrailIcon name="grid" size={34} />
                    <strong className="text-[28px] leading-none">{words.morePhotos(hidden)}</strong>
                    <span className="font-semibold underline underline-offset-5">{words.openGallery}</span>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <PhotoViewer photos={photos} title={title} index={viewerIndex} onIndexChange={setViewerIndex} />
    </section>
  );
};
