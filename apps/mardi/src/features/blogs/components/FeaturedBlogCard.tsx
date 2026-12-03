import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { PersonAvatar } from "@/features/blog-article/components/PersonAvatar";
import { minReadLabel } from "@/lib/i18n/sharedWords";

import { BLOGS_WORDS } from "../blogsWords";
import type { BlogListPost, FeaturedBlogPeople } from "../types";

/** `pageLanguage`: a blog not translated into the page's language links to its main language's page and says so. */
type FeaturedBlogCardProps = { post: BlogListPost; pageLanguage: SiteLanguage; people?: FeaturedBlogPeople };

/** "Start here" (design: V2Blogs' featured card): the photo with its ochre badge beside the topic, title, summary and who wrote it. The whole card is the link. */
export const FeaturedBlogCard = ({ post, pageLanguage, people }: FeaturedBlogCardProps) => {
  const words = BLOGS_WORDS[pageLanguage];
  return (
    <article className={`card group relative mt-5.5 grid overflow-hidden lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]`}>
      <div className="relative aspect-16/10 bg-line">
        {post.image && <SiteImage image={post.image} isPriority sizes="(min-width: 1232px) 640px, (min-width: 1024px) 52vw, 100vw" className="object-cover" />}
        <span className="absolute top-3.5 left-3.5 rounded-full bg-sun px-3 py-1 text-xs leading-4 font-bold text-night">{words.startHere}</span>
      </div>
      <div className="flex flex-col justify-center gap-2.5 px-8 py-7 max-sm:p-5">
        <p className="text-fine text-muted">
          <strong className="font-bold text-sun-ink uppercase">{post.tag}</strong> · {minReadLabel(post.readMinutes, pageLanguage)} · <time dateTime={post.publishedOn}>{post.dateLabel}</time>
        </p>
        <OtherLanguageLabel itemLanguage={post.language} pageLanguage={pageLanguage} className="self-start" />
        <h2 lang={post.language === pageLanguage ? undefined : post.language} className="font-display text-[30px] leading-[1.2] [font-variation-settings:'SOFT'_100] max-sm:text-2xl">
          {/* The link's ::after covers the card, so the whole card opens the blog. */}
          <Link href={post.href} className="text-night no-underline after:absolute after:inset-0 group-hover:text-night group-hover:underline group-hover:underline-offset-3">
            {post.title}
          </Link>
        </h2>
        {post.text && (
          <p lang={post.language === pageLanguage ? undefined : post.language} className="text-muted">
            {post.text}
          </p>
        )}
        {post.author && (
          <p className="mt-1.5 flex items-center gap-2.5 text-small">
            <PersonAvatar name={post.author} photo={people?.authorPhoto} size="tiny" />
            <span>
              <strong className="font-bold">{post.author}</strong>
              {people?.checkerName && ` · ${words.checkedBy(people.checkerName)}`}
            </span>
          </p>
        )}
      </div>
    </article>
  );
};
