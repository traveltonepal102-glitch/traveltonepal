import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { minReadLabel } from "@/lib/i18n/sharedWords";

import { BLOGS_WORDS } from "../blogsWords";
import type { BlogListItem } from "../types";

/**
 * The featured guide, large (design: Guides, the first card): the label with its topic, the title, its words and who
 * wrote it joined by a path line to the reading time, beside its photo.
 */
export const FeaturedGuideCard = async ({ guide }: { guide: BlogListItem }) => {
  const language = await currentLanguage();
  const words = BLOGS_WORDS[language];

  return (
    <Link
      href={guide.href}
      className="grid overflow-hidden rounded-md border border-solid border-line bg-snow text-ink no-underline hover:border-ink hover:text-ink min-[800px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] min-[800px]:gap-8"
    >
      <span className="flex flex-col justify-center gap-3.5 p-[clamp(24px,4vw,40px)]">
        <span className="flex flex-wrap items-center gap-2">
          <span className="eyebrow text-[13px] font-semibold">
            {words.featured} · {guide.tag}
          </span>
          <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={language} />
        </span>
        <span lang={guide.language} className="font-display text-[clamp(26px,3vw,36px)] leading-[1.15] font-semibold">
          {guide.title}
        </span>
        {guide.text && (
          <span lang={guide.language} className="text-muted">
            {guide.text}
          </span>
        )}
        <span className="flex items-center gap-3.5 text-sm text-muted">
          <span>{guide.authorName}</span>
          <span aria-hidden="true" className="path-line max-w-15" />
          <span>{minReadLabel(guide.readMinutes, language)}</span>
        </span>
      </span>
      <span className="relative block min-h-70 bg-sand">
        {guide.image && <SiteImage image={guide.image} isPriority sizes="(min-width: 1240px) 500px, (min-width: 800px) 42vw, 100vw" className="object-cover" />}
      </span>
    </Link>
  );
};
