import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { minReadLabel } from "@/lib/i18n/sharedWords";
import { routesOf } from "@/lib/routes";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogArticle } from "../types";
import { AuthorPortrait } from "./AuthorPortrait";

/** The short line that joins the byline's parts, as a path between places (design: .path); left out where the line wraps (phones). */
const Path = () => <span aria-hidden="true" className="path-line max-w-12 max-sm:hidden" />;

/**
 * The article's top on white (design: Article, hero): where it sits, its topic as the label (with the admin's highlight
 * tag), the title and the lead, then who wrote it, when and how long it takes to read, joined by path lines, and the
 * admin's "updated" line under them.
 */
export const BlogHeader = ({ blog }: { blog: BlogArticle }) => {
  const { language, title, intro, topicLabel, highlightTag, updatedLine, publishedOn, publishedLabel, updatedOn, updatedLabel, readMinutes, author } = blog;
  const words = BLOG_ARTICLE_WORDS[language];
  const routes = routesOf(language);

  return (
    <header className="border-0 border-b border-solid border-line bg-snow">
      <div className="wrap flex max-w-245! flex-col gap-4 pt-[clamp(32px,5vw,56px)] pb-[clamp(28px,4vw,44px)]">
        <Breadcrumbs items={[{ label: words.home, href: routes.home }, { label: words.travelGuides, href: routes.blogs }, { label: topicLabel }]} />
        <p className="eyebrow">{highlightTag ? `${topicLabel} · ${highlightTag}` : topicLabel}</p>
        <h1 className="text-[clamp(34px,4.6vw,52px)] leading-[1.08] text-ink">{title}</h1>
        {intro && <p className="max-w-190 text-xl leading-[1.6] text-muted">{intro}</p>}
        <div className="flex flex-wrap items-center gap-x-4.5 gap-y-2.5 text-sm text-muted">
          <span className="inline-flex items-center gap-2.5">
            <AuthorPortrait author={author} size="small" />
            <span>
              <strong className="text-ink">{author.name}</strong>
              {author.role && `, ${author.role}`}
            </span>
          </span>
          <Path />
          {updatedOn ? (
            <span>
              {words.updated} <time dateTime={updatedOn}>{updatedLabel}</time>
            </span>
          ) : (
            <span>
              {words.published} <time dateTime={publishedOn}>{publishedLabel}</time>
            </span>
          )}
          <Path />
          <span>{minReadLabel(readMinutes, language)}</span>
        </div>
        {updatedLine && <p className="text-sm text-muted">{updatedLine}</p>}
      </div>
    </header>
  );
};
