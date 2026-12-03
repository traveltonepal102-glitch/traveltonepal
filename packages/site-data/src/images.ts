import { photoAltText, photoUrl } from "@ttn/ui/lib/photos";

import type { CoverColumns, ShareColumns } from "./database.types";

/**
 * A picture a page shows: a file in /public (`src`), or a library photo from the admin (`src` is its folder,
 * `variantWidths` the sizes made for it, so the browser downloads only the size it needs).
 */
export type SiteImageSource = {
  src: string;
  alt: string;
  variantWidths?: readonly number[];
  /** A library photo's file name (PhotoFiles), e.g. "tilicho-lake"; missing for photos without one. */
  fileName?: string;
  /** Tiny blurred preview shown while the photo loads. */
  placeholder?: string;
  /** A library photo's caption from the admin, shown when it is opened full size. */
  caption?: string;
};

/**
 * next/image quality for a hero photo under a navy overlay (Home, Treks, Regions): the overlay hides the difference
 * and the smaller file is the page's Largest Contentful Paint. Listed in next.config's images.qualities.
 */
export const HERO_PHOTO_QUALITY = 60;

/**
 * One file of the picture, about `width` px wide, for links and structured data (share previews, Google): a library
 * photo's prepared size, or the /public file itself.
 */
export const imageFileUrl = (image: SiteImageSource, width: number) =>
  image.variantWidths?.length ? photoUrl({ baseUrl: image.src, variantWidths: image.variantWidths, fileName: image.fileName }, width) : image.src;

/**
 * A row's cover photo as a SiteImageSource. Its image text: `alt` (typed for this one use, e.g. a guide's cover),
 * else the photo's own alt text, else its place and `subject` (what the page is about).
 */
export const coverImage = (row: CoverColumns, photosBaseUrl: string, subject: string, alt?: string): SiteImageSource | undefined => {
  if (!row.cover_id || !row.cover_variant_widths?.length) return undefined;
  return {
    src: `${photosBaseUrl}/${row.cover_id}`,
    alt: alt?.trim() || photoAltText({ place: row.cover_place ?? "", altText: row.cover_alt_text }, subject),
    variantWidths: row.cover_variant_widths,
    fileName: row.cover_file_name || undefined,
    placeholder: row.cover_placeholder || undefined,
    caption: row.cover_caption?.trim() || undefined,
  };
};

/**
 * A person's photo (trekking guide, author, team member) as a SiteImageSource: the photo's own alt text typed in the
 * admin, else the person's name. Never the name over typed text: Google Images reads what the admin wrote.
 */
export const personImage = (row: CoverColumns, photosBaseUrl: string, name: string): SiteImageSource | undefined =>
  coverImage(row, photosBaseUrl, name, row.cover_alt_text?.trim() || name);

/** A page's chosen share photo (Google card in the admin) as a SiteImageSource; undefined when none is chosen. */
export const sharePhotoImage = (row: ShareColumns, photosBaseUrl: string, subject: string): SiteImageSource | undefined =>
  coverImage(
    {
      cover_id: row.share_id,
      cover_variant_widths: row.share_variant_widths,
      cover_file_name: row.share_file_name,
      cover_place: row.share_place,
      cover_alt_text: row.share_alt_text,
      cover_caption: row.share_caption,
      cover_placeholder: null,
      cover_width: null,
      cover_height: null,
    },
    photosBaseUrl,
    subject,
  );
