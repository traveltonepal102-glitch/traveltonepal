import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import type { HomeGuide } from "@/features/home/types";

type BlogPostCardProps = {
  guide: HomeGuide;
  /** The page's language: a guide only in another one says so ("auf Englisch"). Rendered on the server and in the list's browser code alike. */
  pageLanguage: SiteLanguage;
  /** The first card a page shows: its photo is fetched first. */
  isPriority?: boolean;
};

/**
 * A travel guide's card (design: Blog, "All guides"; Article, "Keep reading"): the cover photo, the topic, the title, the
 * card's words and when it was written. A guide without a photo gets an orange tile with its topic instead.
 */
export const BlogPostCard = ({ guide, pageLanguage, isPriority = false }: BlogPostCardProps) => (
  <Link
    href={guide.href}
    className="group flex flex-col overflow-hidden rounded-lg border border-solid border-line bg-paper text-ink no-underline hover:border-ink hover:text-ink"
  >
    <span className="relative block aspect-16/10 overflow-hidden bg-mist">
      {guide.image ? (
        <SiteImage image={guide.image} isPriority={isPriority} sizes="(min-width: 1240px) 380px, (min-width: 700px) 46vw, 92vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />
      ) : (
        <span aria-hidden="true" className="absolute inset-0 flex items-end bg-panda p-5 font-display text-3xl leading-none font-extrabold text-ink">
          {guide.tag}
        </span>
      )}
    </span>
    <span className="flex flex-1 flex-col gap-2 px-5 pt-4.5 pb-5.5">
      <span className="flex flex-wrap items-center gap-2">
        <span className="eyebrow text-[12px]! text-glacier-deep!">{guide.tag}</span>
        <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={pageLanguage} />
      </span>
      <span lang={guide.language} className="font-display text-[21px] leading-tight font-bold">
        {guide.title}
      </span>
      {guide.text && (
        <span lang={guide.language} className="text-[15px] leading-normal text-muted">
          {guide.text}
        </span>
      )}
      <span className="mt-auto pt-1.5 text-[13px] text-muted">{guide.meta}</span>
    </span>
  </Link>
);
