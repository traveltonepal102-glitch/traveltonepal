import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Image from "next/image";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { minReadLabel } from "@/lib/i18n/sharedWords";

import type { BlogListItem } from "../types";

/** The topic's tag on the photo takes the design's three colours in turn: charcoal, cream, clay. */
const TAG_COLOURS = ["bg-night text-on-night", "bg-paper text-ink", "bg-rust text-snow"] as const;

type BlogPostCardProps = {
  guide: BlogListItem;
  /** Its place in the list, which picks its tag's colour. */
  index: number;
  /** The page's language: a guide only in another one says so. Rendered on the server and in the list's browser code alike. */
  pageLanguage: SiteLanguage;
  /** The "Read" at its foot, in the page's language. */
  readLabel: string;
};

/**
 * A travel guide's card (design: Guides, the list): the cover photo with the topic on it, the title, the card's words,
 * then the reading time joined by a path line to "Read". A guide without a photo gets the slab with the stone roof.
 */
export const BlogPostCard = ({ guide, index, pageLanguage, readLabel }: BlogPostCardProps) => (
  <Link href={guide.href} className="group flex flex-col overflow-hidden rounded-md border border-solid border-line bg-snow text-ink no-underline hover:border-ink hover:text-ink">
    <span className="relative block aspect-16/10 overflow-hidden bg-night">
      {guide.image ? (
        <SiteImage image={guide.image} sizes="(min-width: 1240px) 380px, (min-width: 800px) 31vw, 92vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />
      ) : (
        <span aria-hidden="true" className="slab absolute inset-0 flex items-center justify-center">
          <Image src="/brand/roof-mark.png" alt="" width={400} height={131} sizes="64px" className="h-auto w-16 opacity-50 invert" />
        </span>
      )}
      <span className={`absolute top-3 left-3 rounded-sm px-2.75 py-1.25 font-display text-[11px] leading-[1.3] font-semibold tracking-[0.2em] uppercase ${TAG_COLOURS[index % TAG_COLOURS.length]}`}>
        {guide.tag}
      </span>
    </span>
    <span className="flex flex-1 flex-col gap-2.5 px-5.5 pt-5 pb-6">
      <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={pageLanguage} className="self-start" />
      <span lang={guide.language} className="font-display text-[21px] leading-[1.3] font-semibold">
        {guide.title}
      </span>
      <span lang={guide.language} className="flex-1 text-[15px] leading-normal text-muted">
        {guide.text}
      </span>
      <span className="flex items-center gap-3 text-[13px] text-muted">
        <span>{minReadLabel(guide.readMinutes, pageLanguage)}</span>
        <span aria-hidden="true" className="path-line" />
        <span className="font-semibold text-rust group-hover:text-mahogany">{readLabel}</span>
      </span>
    </span>
  </Link>
);
