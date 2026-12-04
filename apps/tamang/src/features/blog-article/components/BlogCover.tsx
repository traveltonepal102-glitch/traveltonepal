import type { SiteImageSource } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";

import { ARTICLE_PHOTO_SIZES } from "./blocks/BlogRichText";

/**
 * The guide's cover at the head of its column (design: Article, the first figure): 16:9, its top edge cut along a
 * roof line, with the photo's caption from the library when it has one. The page's main photo, so fetched first.
 */
export const BlogCover = ({ image }: { image: SiteImageSource }) => (
  <figure className="flex flex-col gap-2">
    <div className="relative aspect-video overflow-hidden rounded-sm bg-sand [clip-path:polygon(0_10%,36%_0,100%_12%,100%_100%,0_100%)]">
      <SiteImage image={image} isPriority sizes={ARTICLE_PHOTO_SIZES} className="object-cover" />
    </div>
    {image.caption && <figcaption className="text-sm text-muted">{image.caption}</figcaption>}
  </figure>
);
