import { googleMapLinks } from "@ttn/site-data/googleMapLinks";
import type { SiteImageSource } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { RouteMapFrame } from "@/features/home/components/RouteMapFrame";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

/** The article's reading column: 780px at most. */
const COLUMN_SIZES = "(min-width: 820px) 780px, 100vw";

/** A photo with its caption. */
export const BlogImage = ({ image, caption }: { image: SiteImageSource; caption: string }) => (
  <figure className="flex flex-col gap-2">
    <div className="relative aspect-5/2 overflow-hidden rounded-xl bg-line">
      <SiteImage image={image} sizes={COLUMN_SIZES} className="object-cover" />
    </div>
    {caption && <figcaption className="text-small text-muted">{caption}</figcaption>}
  </figure>
);

/** Several photos side by side. */
export const BlogGallery = ({ images }: { images: readonly SiteImageSource[] }) => (
  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
    {images.map((image) => (
      <li key={image.src} className="relative aspect-4/3 overflow-hidden rounded-xl bg-line">
        <SiteImage image={image} sizes="(min-width: 820px) 252px, 50vw" className="object-cover" />
      </li>
    ))}
  </ul>
);

/** A place on a Google map, loaded only on request or with "External media" allowed. */
export const BlogMap = async ({ title, place }: { title: string; place: string }) => {
  const { embedUrl } = googleMapLinks({ place });
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <figure className="flex flex-col gap-2">
      <RouteMapFrame embedUrl={embedUrl} title={title || words.mapOf(place)} hidesTitleBar={false} />
      {title && <figcaption className="text-small text-muted">{title}</figcaption>}
    </figure>
  );
};

type BlogFileProps = { url: string; title: string; description: string; size: string; format: string; opensInBrowser: boolean };

/** A file to open (a PDF, a photo, a recording) or save (Word, Excel, an archive…), with its format and size. */
export const BlogFile = async ({ url, title, description, size, format, opensInBrowser }: BlogFileProps) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 p-5 text-text no-underline hover:border-forest hover:text-text">
      <span className="icon-box size-11">
        <TrailIcon name="doc" size={22} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-bold text-night">{title}</span>
        {description && <span className="text-base leading-6">{description}</span>}
        <span className="text-small text-muted">
          {format}
          {size && `, ${size}`} {opensInBrowser ? words.opensInTab : words.downloads}
        </span>
      </span>
    </a>
  );
};
