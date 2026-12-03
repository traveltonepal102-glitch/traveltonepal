"use client";

import type { SiteImageSource } from "@ttn/site-data/images";
import Image from "next/image";
import { useState } from "react";

import { PhotoViewer } from "@/components/shared/photo-viewer/PhotoViewer";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import type { HomeBadge } from "../types";
import { GALLERY_WORDS } from "../words/clientWords";

const THUMBS = 6;
const ARROW = "absolute top-1/2 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-snow p-0 text-ink shadow-card hover:bg-fur";
const BADGE_TONES = { brand: "bg-night text-snow", green: "bg-leaf-ink text-snow" } as const;

type HeroGalleryProps = { photos: readonly SiteImageSource[]; title: string; badges: readonly HomeBadge[] };

/**
 * The trek's photos at the top of the page (design: hero gallery): the one shown with the trek editor's badges, the red
 * panda, arrows, its caption and "View full size" (the full-screen viewer); six thumbnails under it, the last one
 * "+N" for the rest. The first photo is the page's LCP image.
 */
export const HeroGallery = ({ photos, title, badges }: HeroGalleryProps) => {
  const words = useWords(GALLERY_WORDS);
  const [shown, setShown] = useState(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const count = photos.length;
  const photo = photos[shown];
  if (!photo) return null;
  const show = (index: number) => setShown((index + count) % count);
  const hasMore = count > THUMBS;

  return (
    <div className="flex flex-col gap-2.5">
      <div className="relative aspect-[16/8.6] overflow-hidden rounded-md bg-night-raised max-sm:aspect-4/3">
        <SiteImage key={photo.src} image={photo} isPriority={shown === 0} sizes="(min-width: 1240px) 812px, (min-width: 1100px) 64vw, 100vw" className="object-cover" />
        {badges.length > 0 && (
          <ul className="absolute top-4.5 left-4.5 m-0 flex list-none flex-wrap gap-2 p-0 pr-16 max-sm:top-3 max-sm:left-3 max-sm:gap-1.5">
            {badges.map((badge) => (
              <li key={badge.label} className={`pill ${BADGE_TONES[badge.tone]} max-sm:gap-1.5 max-sm:px-2.5 max-sm:py-1 max-sm:text-[11px]`}>
                <TrailIcon name={badge.icon} size={14} />
                {badge.label}
              </li>
            ))}
          </ul>
        )}
        <Image src="/brand/red-panda-keyline.png" alt="" width={116} height={128} sizes="48px" className="absolute top-3.5 right-3.5 h-auto w-12" />
        {count > 1 && (
          <>
            <button type="button" onClick={() => show(shown - 1)} aria-label={words.previous} className={`${ARROW} left-4.5`}>
              <TrailIcon name="arrow" size={20} className="rotate-180" />
            </button>
            <button type="button" onClick={() => show(shown + 1)} aria-label={words.next} className={`${ARROW} right-4.5`}>
              <TrailIcon name="arrow" size={20} />
            </button>
          </>
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4.5 text-sm leading-[1.4] font-medium text-snow max-sm:p-3">
          <span className="line-clamp-2 max-w-[60%] rounded-[8px] bg-night/70 px-3 py-2 max-sm:hidden">{photo.caption || photo.alt}</span>
          <button type="button" onClick={() => setViewerIndex(shown)} className="ml-auto inline-flex min-h-10 flex-none cursor-pointer items-center gap-2 rounded-[8px] border-0 bg-night/85 px-3 font-[inherit] text-sm font-bold whitespace-nowrap text-snow hover:bg-night">
            <TrailIcon name="expand" size={16} />
            {words.viewFullSize(shown + 1, count)}
          </button>
        </div>
      </div>
      {count > 1 && (
        <ul className="m-0 grid list-none grid-cols-6 gap-2 p-0 max-[799px]:grid-cols-3">
          {photos.slice(0, THUMBS).map((thumb, index) => {
            const isMore = hasMore && index === THUMBS - 1;
            return (
              <li key={thumb.src}>
                <button
                  type="button"
                  onClick={() => (isMore ? setViewerIndex(index) : setShown(index))}
                  aria-label={isMore ? words.allPhotos(count) : thumb.caption || thumb.alt}
                  aria-pressed={isMore ? undefined : shown === index}
                  className={`relative block aspect-4/3 w-full cursor-pointer overflow-hidden rounded-[8px] border-2 border-solid bg-mist p-0 ${shown === index && !isMore ? "border-rust" : "border-transparent"}`}
                >
                  <SiteImage image={{ ...thumb, alt: "" }} sizes="(min-width: 800px) 130px, 33vw" className="object-cover" />
                  {isMore && <span className="absolute inset-0 flex items-center justify-center bg-night/60 text-base font-bold text-snow">+{count - (THUMBS - 1)}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <PhotoViewer photos={photos} title={title} index={viewerIndex} onIndexChange={setViewerIndex} />
    </div>
  );
};
