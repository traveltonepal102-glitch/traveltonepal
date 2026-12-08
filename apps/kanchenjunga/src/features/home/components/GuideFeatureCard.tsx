import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";

import type { HomeGuide } from "../types";

type GuideFeatureCardProps = {
  guide: HomeGuide;
  /** The page's language: a blog not translated into it links to its main language's page and says so. */
  pageLanguage: SiteLanguage;
  className?: string;
};

/** The featured blog (design: "Read before you go"): words over its photo, darkened from the bottom so they stay readable. The whole card is the link. */
export const GuideFeatureCard = ({ guide, pageLanguage, className = "" }: GuideFeatureCardProps) => {
  const textLang = guide.language === pageLanguage ? undefined : guide.language;
  return (
    <article className={`group relative flex min-h-96 flex-col justify-end gap-3 overflow-hidden rounded-lg bg-charcoal p-6.5 text-white transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0 max-sm:min-h-80 max-sm:p-5 ${className}`}>
      {guide.image && <SiteImage image={guide.image} sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />}
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-charcoal/92 via-charcoal/60 via-50% to-charcoal/0" />
      <span className="relative self-start rounded bg-rhodo px-2.5 py-1.5 text-xs leading-4 font-semibold tracking-[0.14em] text-white uppercase">{guide.tag}</span>
      <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={pageLanguage} className="relative self-start" />
      <h3 lang={textLang} className="relative max-w-150 text-[26px]! leading-8! text-white! max-sm:text-[22px]! max-sm:leading-7!">
        {/* The link's ::after covers the card, so the whole card opens the blog. */}
        <Link href={guide.href} className="text-white no-underline after:absolute after:inset-[-100vmax] hover:text-white group-hover:underline">
          {guide.title}
        </Link>
      </h3>
      {guide.text && (
        <p lang={textLang} className="relative m-0 text-[17px] leading-6.5 text-white/90">
          {guide.text}
        </p>
      )}
      <p className="relative m-0 text-sm leading-5 text-white/80">{guide.meta}</p>
    </article>
  );
};
