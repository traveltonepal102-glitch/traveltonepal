import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { routesOf } from "@/lib/routes";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import { blogJsonLd } from "../seo";
import type { BlogArticle } from "../types";
import { BlogBlock } from "./blocks/BlogBlock";
import { BlogAuthor } from "./BlogAuthor";
import { BlogFeedback } from "./BlogFeedback";
import { BlogHeader } from "./BlogHeader";
import { BlogKeepReading } from "./BlogKeepReading";
import { BlogSidebar } from "./BlogSidebar";
import { BlogTocFolded } from "./BlogTocFolded";

/**
 * One blog (design: V2BlogPost): the breadcrumb, then the article (its top, the cover, the facts and the reading text,
 * the vote and the author) beside a sidebar that stays in view (the trek in this guide, "On this page" and the help
 * box), then "Keep reading". A general blog that turns its sidebar off keeps only "On this page" there, and without
 * contents either the article is centred. On phones the contents fold above the reading text and the sidebar follows the article.
 */
export const BlogArticlePage = ({ blog }: { blog: BlogArticle }) => {
  const { language, toc, showSidebar, title, related } = blog;
  const routes = routesOf(language);
  const words = BLOG_ARTICLE_WORDS[language];
  const hasSidebar = toc.length > 0 || showSidebar;

  return (
    <main id="main">
      <JsonLd data={blogJsonLd(blog)} />
      <article>
        <div className="wrap pt-4.5">
          <Breadcrumbs items={[{ label: words.home, href: routes.home }, { label: words.blog, href: routes.blogs }, { label: title }]} />
        </div>
        <div className={`wrap mt-4.5 grid items-start gap-12 pb-14 ${hasSidebar ? "lg:grid-cols-[minmax(0,1fr)_340px]" : ""}`}>
          <div className={`min-w-0 [--text-measure:none] ${hasSidebar ? "max-w-195" : "mx-auto w-full max-w-195"}`}>
            <BlogHeader blog={blog} />
            {toc.length > 0 && (
              <div className="mt-6.5">
                <BlogTocFolded links={toc} label={words.onThisPage} />
              </div>
            )}
            <div className="mt-6.5 flex flex-col gap-4 text-lg leading-[1.75] text-text max-sm:text-[17px]">
              {blog.blocks.map((block, index) => (
                <BlogBlock key={`${block.type}-${index}`} block={block} blog={blog} />
              ))}
            </div>
            <BlogFeedback slug={blog.slug} />
            <BlogAuthor author={blog.author} heading={words.aboutAuthor} />
          </div>
          {hasSidebar && <BlogSidebar blog={blog} />}
        </div>
      </article>
      {related.length > 0 && <BlogKeepReading posts={related} language={language} />}
    </main>
  );
};
