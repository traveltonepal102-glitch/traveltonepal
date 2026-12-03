import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { minReadLabel } from "@/lib/i18n/sharedWords";

import { initialsOf } from "../blogsRows";
import { BLOGS_WORDS } from "../blogsWords";
import type { BlogListItem } from "../types";

const PILL = "inline-flex rounded-full px-3 py-1 text-[13px] leading-5 font-bold";

/** The featured guide, large (design: Blog, "Featured guide"): its photo beside the topic, title, words and author. */
export const FeaturedGuideCard = async ({ guide }: { guide: BlogListItem }) => {
  const language = await currentLanguage();
  const words = BLOGS_WORDS[language];

  return (
    <section aria-label={words.featuredGuide} className="pb-[clamp(40px,6vw,64px)]">
      <div className="wrap">
        <Link href={guide.href} className="flex flex-wrap overflow-hidden rounded-lg border border-solid border-line bg-snow text-ink no-underline hover:border-ink hover:text-ink">
          <span className="relative block min-h-60 flex-[1_1_520px] bg-mist sm:min-h-80">
            {guide.image && <SiteImage image={guide.image} isPriority sizes="(min-width: 1240px) 640px, 100vw" className="object-cover" />}
          </span>
          <span className="flex flex-[1_1_420px] flex-col justify-center gap-3.5 p-[clamp(24px,4vw,44px)]">
            <span className="flex flex-wrap gap-2">
              <span className={`${PILL} bg-panda text-ink`}>{words.featured}</span>
              <span className={`${PILL} bg-mist text-glacier-deep`}>{guide.tag}</span>
              <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={language} className="inline-flex items-center" />
            </span>
            <span lang={guide.language} className="font-display text-[clamp(26px,3vw,36px)] leading-[1.1] font-extrabold tracking-[-0.015em]">
              {guide.title}
            </span>
            {guide.text && (
              <span lang={guide.language} className="text-[17px] text-muted">
                {guide.text}
              </span>
            )}
            <span className="flex items-center gap-2.5 text-sm text-muted">
              <span aria-hidden="true" className="inline-flex size-9 flex-none items-center justify-center rounded-full bg-night font-display text-sm font-bold text-snow">
                {initialsOf(guide.authorName)}
              </span>
              <span>
                <strong className="text-ink">{guide.authorName}</strong> · {minReadLabel(guide.readMinutes, language)}
              </span>
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
};
