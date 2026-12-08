import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import type { HomeGuide } from "@/features/home/types";

type RelatedGuideCardProps = { guide: HomeGuide; pageLanguage: SiteLanguage };

/** A guide under "Keep reading" (design: `card-g`): the photo, its topic, the title and text, and its day and reading time. The whole card is the link. */
export const RelatedGuideCard = ({ guide, pageLanguage }: RelatedGuideCardProps) => {
  const lang = guide.language === pageLanguage ? undefined : guide.language;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-solid border-line bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-3/2 bg-rhodo-tint">
        {guide.image && <SiteImage image={guide.image} sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-5.5 pt-5 pb-6">
        <p className="text-xs leading-4 font-semibold tracking-[0.16em] text-rhodo uppercase">{guide.tag}</p>
        <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={pageLanguage} className="self-start" />
        <h3 lang={lang} className="text-[21px]! leading-[1.3]!">
          {/* The link's ::after covers the card, so the whole card opens the guide. */}
          <Link href={guide.href} className="text-charcoal no-underline after:absolute after:inset-0 group-hover:text-rhodo">
            {guide.title}
          </Link>
        </h3>
        {guide.text && (
          <p lang={lang} className="text-[15px] leading-[1.6] text-muted">
            {guide.text}
          </p>
        )}
        <p className="mt-auto pt-1 text-sm leading-5 text-muted">{guide.meta}</p>
      </div>
    </article>
  );
};
