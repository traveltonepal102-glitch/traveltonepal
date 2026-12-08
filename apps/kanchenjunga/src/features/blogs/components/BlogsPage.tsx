import { Suspense } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { PageTopDark } from "@/components/shared/PageTopDark";
import { routesOf } from "@/lib/routes";

import { blogTopics } from "../blogFiltering";
import { BLOGS_WORDS } from "../blogsWords";
import { blogsJsonLd } from "../seo";
import { getBlogsPage } from "../services/blogsRepository";
import { BlogAskCard } from "./BlogAskCard";
import { BlogExplorer, BlogExplorerStatic } from "./BlogExplorer";
import { BlogSearchBox } from "./BlogSearchBox";
import { BlogStartHere } from "./BlogStartHere";
import { BlogTopSearch } from "./BlogTopSearch";

/**
 * One page of all blogs (`listPage`: 1 on /blogs, then /blogs/page/2…), design "Plan your trip": the charcoal top from
 * Pages › Travel guides with the search, the featured guide large on the first page ("Start here"), then the topics and
 * the page's guides. Search and topics work in the browser from the address's query, which can't be known when the page
 * is built, hence the Suspense with the page as built.
 */
export const BlogsPage = async ({ listPage }: { listPage: number }) => {
  const page = await getBlogsPage();
  const { language, top, guides } = page;
  const routes = routesOf(language);
  const words = BLOGS_WORDS[language];
  const featured = listPage === 1 ? guides.find((guide) => guide.isFeatured) : undefined;
  const crumbs = [{ label: words.home, href: routes.home }, ...(listPage > 1 ? [{ label: words.blogs, href: routes.blogs }, { label: words.pageCrumb(listPage) }] : [{ label: words.blogs }])];
  const explorer = { guides, listPage, featuredSlug: featured?.slug, askCard: <BlogAskCard /> };

  return (
    <main id="main">
      <JsonLd data={blogsJsonLd(page, listPage)} />
      <PageTopDark crumbs={crumbs} eyebrow={top.eyebrow} heading={top.heading} intro={top.intro}>
        <Suspense fallback={<BlogSearchBox value="" />}>
          <BlogTopSearch topics={blogTopics(guides).map((topic) => topic.id)} />
        </Suspense>
      </PageTopDark>
      {featured && <BlogStartHere guide={featured} language={language} />}
      <Suspense fallback={<BlogExplorerStatic {...explorer} />}>
        <BlogExplorer {...explorer} />
      </Suspense>
    </main>
  );
};
