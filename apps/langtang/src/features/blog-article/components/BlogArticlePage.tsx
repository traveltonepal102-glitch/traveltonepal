import Link from "next/link";
import { Fragment } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { BlogPostCard } from "@/features/blogs/components/BlogPostCard";
import { routesOf } from "@/lib/routes";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import { blogJsonLd } from "../seo";
import type { BlogArticle } from "../types";
import { BlogBlock } from "./blocks/BlogBlock";
import { BlogAuthor } from "./BlogAuthor";
import { BlogFacts } from "./BlogFacts";
import { BlogFeedback } from "./BlogFeedback";
import { BlogHeader } from "./BlogHeader";
import { BlogHelpBox } from "./BlogHelpBox";
import { BlogToc } from "./BlogToc";
import { BlogTocFolded } from "./BlogTocFolded";
import { GuideTrekCard } from "./GuideTrekCard";

/**
 * One travel guide (design: Article): the top with its cover, then the article beside a rail that stays in view ("In
 * this guide" and the help box; on a phone the contents fold above the article and the help box follows it). The guide's
 * trek comes just before its questions, else after its text; then the feedback, the author and "Keep reading".
 */
export const BlogArticlePage = ({ blog }: { blog: BlogArticle }) => {
  const { language, toc, showSidebar, trek, helpBox, title, related, blocks } = blog;
  const words = BLOG_ARTICLE_WORDS[language];
  const faqIndex = blocks.findIndex((block) => block.type === "faq");
  const trekCard = showSidebar && trek ? <GuideTrekCard trek={trek} /> : null;
  const hasRail = toc.length > 0 || showSidebar;

  return (
    <main id="main">
      <JsonLd data={blogJsonLd(blog)} />
      <article>
        <BlogHeader blog={blog} />
        <div className="wrap flex flex-wrap items-start gap-12 pb-[clamp(56px,8vw,96px)]">
          <div className={`flex min-w-0 flex-[999_1_600px] flex-col gap-5.5 text-[17px] leading-[1.7] [--text-measure:none] ${hasRail ? "max-w-190" : "mx-auto max-w-190"}`}>
            {toc.length > 0 && <BlogTocFolded links={toc} />}
            <BlogFacts facts={blog.facts} />
            {blocks.map((block, index) => (
              <Fragment key={`${block.type}-${index}`}>
                {index === faqIndex && trekCard}
                <BlogBlock block={block} blog={blog} />
              </Fragment>
            ))}
            {faqIndex < 0 && trekCard}
            {/* Votes are counted per guide by its main slug, the same in every language (record_guide_feedback). */}
            <BlogFeedback slug={blog.mainSlug} />
            <BlogAuthor author={blog.author} checker={blog.checker} />
          </div>
          {hasRail && (
            <aside aria-label={words.inThisGuide} className="flex min-w-0 flex-[1_1_280px] flex-col gap-4 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-112px)] lg:overflow-y-auto lg:[scrollbar-width:thin]">
              {toc.length > 0 && (
                <div className="max-lg:hidden">
                  <BlogToc links={toc} />
                </div>
              )}
              {showSidebar && <BlogHelpBox box={helpBox} blogTitle={title} />}
            </aside>
          )}
        </div>
      </article>
      {related.length > 0 && (
        <section aria-labelledby="keep-reading-h" className="border-0 border-t border-solid border-line bg-snow py-[clamp(48px,7vw,80px)]">
          <div className="wrap flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <h2 id="keep-reading-h" className="text-[clamp(26px,3vw,34px)]!">
                {words.keepReading}
              </h2>
              <Link href={routesOf(language).blogs} className="inline-flex min-h-11 items-center gap-1.5 font-bold">
                {words.allTravelGuides}
                <TrailIcon name="arrow" size={18} />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((guide) => (
                <BlogPostCard key={guide.slug} guide={guide} pageLanguage={language} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};
