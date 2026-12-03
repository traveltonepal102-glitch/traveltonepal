import { Suspense } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { InnerPageBanner } from "@/components/shared/InnerPageBanner";
import { getBlogArticle } from "@/features/blog-article/services/blogArticleRepository";
import { routesOf } from "@/lib/routes";

import { splitFeaturedBlog } from "../blogFiltering";
import { BLOGS_WORDS } from "../blogsWords";
import { blogsJsonLd } from "../seo";
import { getBlogsPage } from "../services/blogsRepository";
import type { FeaturedBlogPeople } from "../types";
import { BlogExplorer, BlogExplorerStatic } from "./BlogExplorer";
import { BlogPlanCard } from "./BlogPlanCard";

/** Who wrote and checked the "Start here" blog, from its page (the list's rows have only the author's name). */
const featuredPeople = async (slug: string | undefined): Promise<FeaturedBlogPeople | undefined> => {
  const article = slug ? await getBlogArticle(slug) : undefined;
  return article && { authorPhoto: article.author.photo, checkerName: article.checker?.name };
};

/**
 * One page of all blogs (`listPage`: 1 on /blogs, then /blogs/page/2…; design: V2Blogs): the paper banner from Pages ›
 * Travel guides, then search, topics, the "Start here" blog, the page's blogs with the "Planning a trek?" card and the
 * page numbers. Search and topics work in the browser from the address's query, which can't be known when the page is
 * built, hence the Suspense with the page as built.
 */
export const BlogsPage = async ({ listPage }: { listPage: number }) => {
  const page = await getBlogsPage();
  const { language, top, guides, featuredSlug } = page;
  const routes = routesOf(language);
  const words = BLOGS_WORDS[language];
  const people = listPage === 1 ? await featuredPeople(splitFeaturedBlog(guides, featuredSlug).featured?.slug) : undefined;
  const crumbs = listPage > 1 ? [{ label: words.blog, href: routes.blogs }, { label: words.pageCrumb(listPage) }] : [{ label: words.blog }];
  const props = { guides, featuredSlug, featuredPeople: people, listPage, planCard: <BlogPlanCard /> };

  return (
    <main id="main">
      <JsonLd data={blogsJsonLd(page, listPage)} />
      <InnerPageBanner homeHref={routes.home} crumbs={crumbs} label={top.eyebrow} title={top.heading} intro={top.intro} />
      <div className="wrap pt-6 pb-14">
        <Suspense fallback={<BlogExplorerStatic {...props} />}>
          <BlogExplorer {...props} />
        </Suspense>
      </div>
    </main>
  );
};
