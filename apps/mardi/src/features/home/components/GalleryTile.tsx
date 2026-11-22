import type { ReactNode } from "react";

import { SiteImage } from "@/components/ui/SiteImage";

import type { PlacedPhoto } from "../types";

type GalleryTileProps = {
  photo: PlacedPhoto;
  /** The button's words: which photo it opens. */
  label: string;
  /** The tile's place in the mosaic. */
  className: string;
  sizes: string;
  /** The large photo: the page's LCP image, fetched first. */
  isPriority?: boolean;
  onOpen: () => void;
  /** Laid over the photo (the large tile's "View all photos"). */
  children?: ReactNode;
};

/** One photo of the mosaic at the top (design: V2Home `.gallery` button): the whole tile opens it in the viewer. */
export const GalleryTile = ({ photo, label, className, sizes, isPriority = false, onOpen, children }: GalleryTileProps) => (
  <div className={`relative overflow-hidden bg-line ${className}`}>
    <button type="button" onClick={onOpen} aria-label={label} className="group absolute inset-0 block cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-snow">
      {/* The image keeps its own text: Google Images reads it, not the button's label. */}
      <SiteImage image={photo} sizes={sizes} isPriority={isPriority} className="object-cover transition-transform duration-400 ease-in-out group-hover:scale-103 motion-reduce:transition-none" />
    </button>
    {children}
  </div>
);
