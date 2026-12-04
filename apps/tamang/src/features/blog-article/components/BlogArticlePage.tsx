import { JsonLd } from "@/components/shared/JsonLd";
import { PlanBand } from "@/features/home/components/PlanBand";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import { blogJsonLd } from "../seo";
import type { BlogArticle, BlogBlock as Block } from "../types";
import { BlogBlock } from "./blocks/BlogBlock";
import { BlogAuthor } from "./BlogAuthor";
import { BlogCover } from "./BlogCover";
import { BlogFacts } from "./BlogFacts";
import { BlogFeedback } from "./BlogFeedback";
import { BlogHeader } from "./BlogHeader";
import { BlogHelpBox } from "./BlogHelpBox";
import { BlogReadNext } from "./BlogReadNext";
import { BlogToc } from "./BlogToc";
import { BlogTocFolded } from "./BlogTocFolded";
import { GuideTrekCard } from "./GuideTrekCard";

/** The sections "In this guide" lists get their number ("01"), in the guide's order. */
const isNumbered = (block: Block) => block.type === "text" || (block.type === "heading" && block.level === "h2");

const sectionNumbers = (blocks: readonly Block[]) => {
  let count = 0;
  return blocks.map((block) => (isNumbered(block) ? ++count : undefined));
};

/**
 * One travel guide (design: Article): the white top, then the article (cover, facts, the guide's blocks with numbered
 * sections, the feedback and who wrote it) beside a rail that stays in view ("In this guide", "The trek" and the help
 * box; on a phone the contents fold above the article and the rest follows it), "Read next" and the plan band.
 */
export const BlogArticlePage = ({ blog }: { blog: BlogArticle }) => {
  const { language, toc, showSidebar, trek, helpBox, title, related, blocks } = blog;
  const words = BLOG_ARTICLE_WORDS[language];
  const numbers = sectionNumbers(blocks);
  const hasRail = toc.length > 0 || showSidebar;

  return (
    <main id="main">
      <JsonLd data={blogJsonLd(blog)} />
      <article>
        <BlogHeader blog={blog} />
        <div className="wrap flex flex-wrap items-start gap-12 pt-10 pb-18">
          <div className={`flex min-w-0 flex-[999_1_560px] flex-col gap-8 [--text-measure:none] ${hasRail ? "max-w-190" : "mx-auto max-w-190"}`}>
            {toc.length > 0 && <BlogTocFolded links={toc} />}
            <BlogCover image={blog.image} />
            <BlogFacts facts={blog.facts} />
            {blocks.map((block, index) => (
              <BlogBlock key={`${block.type}-${index}`} block={block} blog={blog} number={numbers[index]} />
            ))}
            {/* Votes are counted per guide by its main slug, the same in every language (record_guide_feedback). */}
            <BlogFeedback slug={blog.mainSlug} />
            <BlogAuthor author={blog.author} checker={blog.checker} />
          </div>
          {hasRail && (
            <aside aria-label={words.inThisGuide} className="flex min-w-0 max-w-85 flex-[1_1_280px] flex-col gap-4 max-lg:max-w-none lg:sticky lg:top-5 lg:max-h-[calc(100dvh-40px)] lg:overflow-y-auto lg:[scrollbar-width:thin]">
              {toc.length > 0 && (
                <div className="max-lg:hidden">
                  <BlogToc links={toc} />
                </div>
              )}
              {showSidebar && trek && <GuideTrekCard trek={trek} />}
              {showSidebar && <BlogHelpBox box={helpBox} blogTitle={title} />}
            </aside>
          )}
        </div>
        {related.length > 0 && <BlogReadNext guides={related} language={language} />}
      </article>
      <PlanBand trekName={trek?.name} />
    </main>
  );
};
