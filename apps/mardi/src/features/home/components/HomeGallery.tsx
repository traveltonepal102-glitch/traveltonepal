"use client";

import { useState } from "react";

import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import type { PlacedPhoto } from "../types";
import { CLIENT_WORDS } from "../words/clientWords";
import { GalleryTile } from "./GalleryTile";

type HomeGalleryProps = {
  /** The page's photo first (the large one, the page's LCP image), then the trek's others. */
  photos: readonly PlacedPhoto[];
  /** The trek's name, for the viewer. */
  title: string;
};

const SMALL_SIZES = "(min-width: 1001px) 292px, 50vw";

/**
 * The mosaic for 4, 3, 2 or 1 photos (design: V2Home `.gallery`): two small photos stacked, the large one over two rows
 * and a tall one on the right, 180px rows with 6px gaps; with fewer photos, as many as fit. Up to 1000px: the large
 * photo across the top and two small ones under it.
 */
const LAYOUTS = {
  4: {
    grid: "grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] grid-rows-[180px_180px] max-[1000px]:grid-cols-2 max-[1000px]:grid-rows-[260px_150px]",
    tiles: [
      "col-start-2 row-span-2 row-start-1 max-[1000px]:col-span-2 max-[1000px]:col-start-1 max-[1000px]:row-span-1",
      "col-start-1 row-start-1 max-[1000px]:row-start-2",
      "col-start-1 row-start-2 max-[1000px]:col-start-2",
      "col-start-3 row-span-2 row-start-1 max-[1000px]:hidden",
    ],
    mainSizes: "(min-width: 1232px) 584px, (min-width: 1001px) 48vw, calc(100vw - 32px)",
  },
  3: {
    grid: "grid-cols-[minmax(0,2fr)_minmax(0,1fr)] grid-rows-[180px_180px] max-[1000px]:grid-cols-2 max-[1000px]:grid-rows-[260px_150px]",
    tiles: ["col-start-1 row-span-2 row-start-1 max-[1000px]:col-span-2 max-[1000px]:row-span-1", "col-start-2 row-start-1 max-[1000px]:col-start-1 max-[1000px]:row-start-2", "col-start-2 row-start-2"],
    mainSizes: "(min-width: 1232px) 776px, (min-width: 1001px) 64vw, calc(100vw - 32px)",
  },
  2: {
    grid: "grid-cols-[minmax(0,2fr)_minmax(0,1fr)] grid-rows-[366px] max-[1000px]:grid-cols-1 max-[1000px]:grid-rows-[260px_150px]",
    tiles: ["", ""],
    mainSizes: "(min-width: 1232px) 776px, (min-width: 1001px) 64vw, calc(100vw - 32px)",
  },
  1: { grid: "grid-cols-1 grid-rows-[366px] max-[1000px]:grid-rows-[260px]", tiles: [""], mainSizes: "(min-width: 1232px) 1168px, calc(100vw - 32px)" },
} as const;

const layoutFor = (count: number) => LAYOUTS[Math.min(count, 4) as keyof typeof LAYOUTS];

/** The trek's photos at the top of its page: every tile and "View all photos" open the full-screen viewer, one photo at a time. */
export const HomeGallery = ({ photos, title }: HomeGalleryProps) => {
  const words = useWords(CLIENT_WORDS).gallery;
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const layout = layoutFor(photos.length);

  return (
    <div className={`mt-3.5 grid gap-1.5 overflow-hidden rounded-[10px] ${layout.grid}`}>
      {layout.tiles.map((placement, index) => {
        const photo = photos[index];
        if (!photo) return null;
        return (
          <GalleryTile
            key={photo.src}
            photo={photo}
            label={words.openPhoto(index + 1, photos.length, photo.place ?? photo.alt)}
            className={placement}
            sizes={index === 0 ? layout.mainSizes : SMALL_SIZES}
            isPriority={index === 0}
            onOpen={() => setViewerIndex(index)}
          >
            {index === 0 && photos.length > 1 && (
              <button
                type="button"
                onClick={() => setViewerIndex(0)}
                className="absolute right-3.5 bottom-3.5 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-solid border-snow/40 bg-night/72 px-4 font-body text-sm leading-none font-bold whitespace-nowrap text-snow hover:bg-night focus-visible:outline-snow"
              >
                <TrailIcon name="image" size={16} />
                {words.viewAll(photos.length)}
              </button>
            )}
          </GalleryTile>
        );
      })}
      <PhotoViewer photos={photos} title={title} index={viewerIndex} onIndexChange={setViewerIndex} />
    </div>
  );
};
