import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogArticle } from "../types";
import { BlogTrekCard } from "./blocks/BlogTrekCard";
import { BlogHelpBox } from "./BlogHelpBox";
import { BlogToc } from "./BlogToc";

/**
 * Beside the article, staying in view (design: the 340px sidebar): the trek in this guide, "On this page" and the help
 * box. A blog that turns its sidebar off keeps only "On this page", on wide screens. On a screen too short for all of
 * it, the sidebar scrolls by itself.
 */
export const BlogSidebar = ({ blog }: { blog: BlogArticle }) => {
  const { language, toc, showSidebar, mainTrek, helpBox, title } = blog;

  return (
    <aside aria-label={BLOG_ARTICLE_WORDS[language].aboutBlog} className={`min-w-0 self-stretch ${showSidebar ? "" : "max-lg:hidden"}`}>
      <div className="flex flex-col gap-4 *:flex-none lg:sticky lg:top-4 lg:max-h-[calc(100dvh-32px)] lg:overflow-y-auto lg:[scrollbar-width:thin]">
        {showSidebar && mainTrek && <BlogTrekCard trek={mainTrek} layout="side" />}
        {toc.length > 0 && (
          <div className="max-lg:hidden">
            <BlogToc links={toc} />
          </div>
        )}
        {showSidebar && <BlogHelpBox box={helpBox} blogTitle={title} />}
      </div>
    </aside>
  );
};
