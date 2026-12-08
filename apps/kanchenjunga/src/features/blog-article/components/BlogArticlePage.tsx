import Link from "next/link";

import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { routesOf } from "@/lib/routes";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import { blogJsonLd } from "../seo";
import type { BlogArticle } from "../types";
import { BlogBlock } from "./blocks/BlogBlock";
import { BlogAuthor } from "./BlogAuthor";
import { BlogFeedback } from "./BlogFeedback";
import { BlogHeader } from "./BlogHeader";
import { BlogHelpBox, BlogTocFolded, PlanThisTrek } from "./BlogSideParts";
import { BlogToc } from "./BlogToc";
import { RelatedGuideCard } from "./RelatedGuideCard";

/** The columns beside the article: "On this page" on the left from 1280px, the trek and help box on the right from 1024px. */
const columnsOf = (hasToc: boolean, hasAside: boolean) => {
  if (hasToc && hasAside) return "lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[230px_minmax(0,1fr)_300px]";
  if (hasToc) return "xl:grid-cols-[230px_minmax(0,1fr)]";
  return hasAside ? "lg:grid-cols-[minmax(0,1fr)_300px]" : "";
};

/**
 * One blog (design: Article): the snow top with the photo and its facts, then "On this page", the article and, unless
 * the blog turns them off, its trek and the help box, each staying in view. Below 1280px the contents fold above the
 * article; on a phone the trek and help box follow it. "Keep reading" closes the page on snow.
 */
export const BlogArticlePage = ({ blog }: { blog: BlogArticle }) => {
  const { toc, showSidebar, trek, helpBox, title, related, language } = blog;
  const hasToc = toc.length > 0;
  const words = BLOG_ARTICLE_WORDS[language];

  return (
    <main id="main">
      <JsonLd data={blogJsonLd(blog)} />
      <BlogHeader blog={blog} />
      <div className={`wrap grid items-start gap-x-12 gap-y-10 pt-10 pb-11 md:pt-14 md:pb-16 ${columnsOf(hasToc, showSidebar)}`}>
        {hasToc && (
          <div className="sticky top-6 hidden xl:block">
            <BlogToc links={toc} label={words.onThisPage} />
          </div>
        )}
        <article className={`flex w-full max-w-185 min-w-0 flex-col gap-7 text-lg leading-[1.75] [--text-measure:none] ${showSidebar ? "" : "mx-auto xl:mx-0"}`}>
          {hasToc && <BlogTocFolded links={toc} label={words.onThisPage} />}
          {blog.blocks.map((block, index) => (
            <BlogBlock key={`${block.type}-${index}`} block={block} blog={blog} />
          ))}
          <BlogFeedback slug={blog.mainSlug} />
          <BlogAuthor author={blog.author} words={words} />
        </article>
        {showSidebar && (
          <aside aria-label={words.aboutBlog} className="min-w-0 self-stretch">
            {/* Stays in view beside the article; on a screen too short for all of it, it scrolls by itself. */}
            <div className="flex flex-col gap-4 *:flex-none lg:sticky lg:top-6 lg:max-h-[calc(100dvh-48px)] lg:overflow-y-auto lg:[scrollbar-width:thin]">
              {trek && <PlanThisTrek trek={trek} />}
              <BlogHelpBox box={helpBox} blogTitle={title} />
            </div>
          </aside>
        )}
      </div>
      {related.length > 0 && (
        <section aria-labelledby="keep-reading-h" className="bg-snow">
          <div className="wrap py-11 md:py-15">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <SectionHeading id="keep-reading-h" eyebrow={words.keepReading} title={words.moreGuides} />
              <Link href={routesOf(language).blogs} className="inline-flex min-h-11 items-center gap-2 font-bold no-underline">
                {words.allGuides}
                <TrailIcon name="arrow" size={18} />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((guide) => (
                <RelatedGuideCard key={guide.slug} guide={guide} pageLanguage={language} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};
