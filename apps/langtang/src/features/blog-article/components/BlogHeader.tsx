import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SiteImage } from "@/components/ui/SiteImage";
import { initialsOf } from "@/features/blogs/blogsRows";
import { ROUTES } from "@/lib/routes";

import type { BlogArticle } from "../types";

const PILL = "inline-flex rounded-full px-3 py-1 text-[13px] leading-5 font-bold";

/**
 * The article's top (design: Article, hero): where it sits, its topic and trek, the title and intro, who wrote it and
 * when, then the cover photo as wide as the page.
 */
export const BlogHeader = ({ blog }: { blog: BlogArticle }) => {
  const { title, intro, image, topicLabel, highlightTag, trek, updatedLine, publishedOn, publishedLabel, updatedOn, updatedLabel, readMinutes, author } = blog;
  const tag = highlightTag ?? trek?.name;

  return (
    <header className="pt-[clamp(32px,5vw,56px)] pb-7">
      <div className="wrap flex flex-col gap-4.5">
        <Breadcrumbs items={[{ label: "Home", href: ROUTES.home }, { label: "Travel guides", href: ROUTES.blogs }, { label: topicLabel }]} />
        <p className="flex flex-wrap gap-2">
          <span className={`${PILL} bg-mist text-glacier-deep`}>{topicLabel}</span>
          {tag && <span className={`${PILL} bg-fur text-mahogany`}>{tag}</span>}
        </p>
        <h1 className="max-w-225 text-[clamp(36px,4.6vw,58px)]! leading-[1.02]!">{title}</h1>
        {intro && <p className="max-w-190 text-[19px] leading-[1.6] text-muted">{intro}</p>}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2.5">
              <span className="relative inline-flex size-10 flex-none items-center justify-center overflow-hidden rounded-full bg-night font-display font-bold text-snow">
                {author.photo ? <SiteImage image={{ ...author.photo, alt: "" }} sizes="40px" className="object-cover" /> : <span aria-hidden="true">{initialsOf(author.name)}</span>}
              </span>
              <span>
                By <strong className="text-ink">{author.name}</strong>
                {author.role && `, ${author.role}`}
              </span>
            </span>
            {updatedOn ? (
              <span>
                Updated <time dateTime={updatedOn}>{updatedLabel}</time>
              </span>
            ) : (
              <span>
                Published <time dateTime={publishedOn}>{publishedLabel}</time>
              </span>
            )}
            <span>{readMinutes} min read</span>
            {updatedLine && <span>{updatedLine}</span>}
        </div>
        <div className="relative mt-2 aspect-16/10 min-h-60 overflow-hidden rounded-lg bg-mist sm:aspect-21/9">
          <SiteImage image={image} isPriority sizes="(min-width: 1240px) 1144px, 100vw" className="object-cover" />
        </div>
      </div>
    </header>
  );
};
