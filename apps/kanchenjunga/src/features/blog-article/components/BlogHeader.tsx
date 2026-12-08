import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { minReadLabel } from "@/lib/i18n/sharedWords";
import { routesOf } from "@/lib/routes";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogArticle } from "../types";
import { BlogBylines } from "./BlogBylines";
import { BlogFacts } from "./BlogFacts";

const TAG = "rounded-sm px-2.5 py-1.5 text-xs leading-4 font-semibold tracking-[0.14em] uppercase";

/**
 * The top on a snow band (design: Article): where it sits, the topic and the trek's tag, the reading time and day, the
 * title and intro, who wrote and checked it, then the photo with the key facts under it.
 */
export const BlogHeader = ({ blog }: { blog: BlogArticle }) => {
  const { language, title, intro, image, topicLabel, highlightTag, publishedOn, publishedLabel, updatedOn, updatedLabel, readMinutes, facts } = blog;
  const words = BLOG_ARTICLE_WORDS[language];
  const routes = routesOf(language);
  const hasFacts = facts.length > 0;

  return (
    <header>
      <div className="bg-snow pt-8 md:pt-9">
        <div className="wrap">
          <Breadcrumbs items={[{ label: words.home, href: routes.home }, { label: words.blogs, href: routes.blogs }, { label: title }]} />
          <div className="mt-9 max-w-235 md:mt-11">
            <p className="flex flex-wrap items-center gap-2.5">
              <span className={`${TAG} bg-rhodo text-white`}>{topicLabel}</span>
              {highlightTag && <span className={`${TAG} border border-solid border-line bg-white text-charcoal`}>{highlightTag}</span>}
              <span className="inline-flex items-center gap-1.5 px-1 text-sm leading-5 font-semibold text-muted">
                <TrailIcon name="clock" size={16} />
                {minReadLabel(readMinutes, language)} ·{" "}
                {updatedOn ? (
                  <>
                    {words.updated} <time dateTime={updatedOn}>{updatedLabel}</time>
                  </>
                ) : (
                  <time dateTime={publishedOn}>{publishedLabel}</time>
                )}
              </span>
            </p>
            <h1 className="mt-5 lg:text-[56px] lg:leading-[1.08]">{title}</h1>
            {intro && <p className="mt-5 text-lg leading-[1.65] text-text md:text-xl">{intro}</p>}
            <BlogBylines blog={blog} />
          </div>
          <div className={`relative mt-10 aspect-16/10 overflow-hidden bg-rhodo-tint md:aspect-21/9 ${hasFacts ? "rounded-t-lg" : "rounded-lg"}`}>
            <SiteImage image={image} isPriority sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
      {hasFacts && (
        <div className="wrap">
          <BlogFacts facts={facts} />
        </div>
      )}
    </header>
  );
};
