import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { PersonAvatar } from "@/components/shared/PersonAvatar";
import { primaryButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { minReadLabel } from "@/lib/i18n/sharedWords";

import { BLOGS_WORDS } from "../blogsWords";
import type { BlogListItem } from "../types";

type BlogStartHereProps = { guide: BlogListItem; language: SiteLanguage };

/** "Start here": the website's featured guide, large, above the list on its first page (design: Plan your trip). */
export const BlogStartHere = ({ guide, language }: BlogStartHereProps) => {
  const words = BLOGS_WORDS[language];
  const lang = guide.language === language ? undefined : guide.language;
  return (
    <section aria-labelledby="start-here-h" className="wrap pt-12 pb-2 md:pt-12">
      <p id="start-here-h" className="eyebrow mb-4.5">
        {words.startHere}
      </p>
      <article className="group relative flex overflow-hidden rounded-lg bg-snow transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-raised max-lg:flex-col motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        <div className="relative aspect-16/10 bg-rhodo-tint lg:w-[58%] lg:flex-none">
          {guide.image && <SiteImage image={guide.image} isPriority sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw" className="object-cover" />}
        </div>
        <div className="flex flex-1 flex-col justify-center gap-4 p-6 md:p-12">
          <p className="flex flex-wrap gap-2.5">
            <span className="rounded-sm bg-rhodo px-2.5 py-1.5 text-xs leading-4 font-semibold tracking-[0.14em] text-white uppercase">{guide.tag}</span>
            <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={language} className="self-center" />
          </p>
          <h2 lang={lang} className="text-[28px]! leading-[1.15]! md:text-4xl!">
            {/* The link's ::after covers the card, so the whole card opens the guide. */}
            <Link href={guide.href} className="text-charcoal no-underline after:absolute after:inset-0 group-hover:text-rhodo">
              {guide.title}
            </Link>
          </h2>
          {guide.text && (
            <p lang={lang} className="text-lg leading-[1.65] text-text">
              {guide.text}
            </p>
          )}
          <p className="flex items-center gap-3 text-[15px] leading-5 text-muted">
            <PersonAvatar name={guide.author} size={40} />
            <span>
              <strong className="font-semibold text-charcoal">{guide.author}</strong>
              <br />
              <time dateTime={guide.publishedOn}>{guide.publishedLabel}</time> · {minReadLabel(guide.readMinutes, language)}
            </span>
          </p>
          <span aria-hidden="true" className={`${primaryButton} mt-1.5 self-start`}>
            {words.readGuide}
            <TrailIcon name="arrow" size={18} />
          </span>
        </div>
      </article>
    </section>
  );
};
