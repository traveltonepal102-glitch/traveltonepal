import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { PersonAvatar } from "@/components/shared/PersonAvatar";
import { SiteImage } from "@/components/ui/SiteImage";
import { minReadLabel } from "@/lib/i18n/sharedWords";

import type { BlogListItem } from "../types";

type BlogListCardProps = { guide: BlogListItem; pageLanguage: SiteLanguage; isPriority?: boolean };

/** A guide on the list (design: `card-g`): the photo, its topic and reading time, the title and text, and who wrote it. The whole card is the link. */
export const BlogListCard = ({ guide, pageLanguage, isPriority = false }: BlogListCardProps) => {
  const lang = guide.language === pageLanguage ? undefined : guide.language;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-solid border-line bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-3/2 bg-rhodo-tint">
        {guide.image && <SiteImage image={guide.image} isPriority={isPriority} sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />}
      </div>
      <div className="flex flex-1 flex-col gap-3 px-6 pt-5.5 pb-6">
        <p className="text-xs leading-4 font-semibold tracking-[0.16em] text-rhodo uppercase">
          {guide.tag} · {minReadLabel(guide.readMinutes, pageLanguage)}
        </p>
        <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={pageLanguage} className="self-start" />
        <h3 lang={lang} className="text-[22px]! leading-[1.3]!">
          {/* The link's ::after covers the card, so the whole card opens the guide. */}
          <Link href={guide.href} className="text-charcoal no-underline after:absolute after:inset-0 group-hover:text-rhodo">
            {guide.title}
          </Link>
        </h3>
        {guide.text && (
          <p lang={lang} className="flex-1 text-base leading-[1.6] text-muted">
            {guide.text}
          </p>
        )}
        <p className="mt-auto flex items-center gap-2.5 border-0 border-t border-solid border-line pt-3.5 text-sm leading-5 text-muted">
          <PersonAvatar name={guide.author} size={32} />
          <span className="min-w-0 flex-1">{guide.author}</span>
          <time dateTime={guide.publishedOn}>{guide.publishedLabel}</time>
        </p>
      </div>
    </article>
  );
};
