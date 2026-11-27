import { Suspense } from "react";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { ROUTES } from "@/lib/routes";

import { blogTopics } from "../blogFiltering";
import { pickFeatured } from "../blogsRows";
import { blogsJsonLd } from "../seo";
import { getBlogsPage } from "../services/blogsRepository";
import { BlogExplorer, BlogExplorerStatic } from "./BlogExplorer";
import { BlogSearch } from "./BlogSearch";
import { BlogSearchBox } from "./BlogSearchBox";
import { BlogTrekCallout } from "./BlogTrekCallout";
import { FeaturedGuideCard } from "./FeaturedGuideCard";
import { StartHereList } from "./StartHereList";

/**
 * One page of the travel guides (design: Blog; `listPage`: 1 on /blogs, then /blogs/page/2…): the title from Pages ›
 * Travel guides with the search and "Start with these" beside it, the featured guide (first page only), every guide with
 * topics and pages, and the main trek. Search and topics follow the address's query, which can't be known when the page
 * is built, hence the Suspense with the page as built. Empty parts are left out.
 */
export const BlogsPage = async ({ listPage }: { listPage: number }) => {
  const page = await getBlogsPage();
  const { top, guides, startHere, trek } = page;
  const featured = listPage === 1 ? pickFeatured(guides) : undefined;
  const topics = blogTopics(guides).map((topic) => topic.id);

  return (
    <main id="main">
      <JsonLd data={blogsJsonLd(page, listPage)} />
      <section aria-labelledby="blogs-h" className="pt-[clamp(40px,6vw,72px)] pb-[clamp(32px,5vw,56px)]">
        <div className="wrap flex flex-wrap items-start gap-10">
          <div className="flex flex-[1_1_520px] flex-col gap-4.5">
            <Breadcrumbs
              items={[{ label: "Home", href: ROUTES.home }, ...(listPage > 1 ? [{ label: "Travel guides", href: ROUTES.blogs }, { label: `Page ${listPage}` }] : [{ label: "Travel guides" }])]}
            />
            {top.eyebrow && <p className="eyebrow">{top.eyebrow}</p>}
            <h1 id="blogs-h" className="text-[clamp(38px,4.8vw,60px)]! leading-none!">
              {top.heading}
            </h1>
            {top.intro && <p className="max-w-140 text-lead text-muted">{top.intro}</p>}
            {guides.length > 0 && (
              <Suspense fallback={<BlogSearchBox value="" />}>
                <BlogSearch topics={topics} />
              </Suspense>
            )}
          </div>
          {startHere.length > 0 && <StartHereList guides={startHere} />}
        </div>
      </section>
      {featured && <FeaturedGuideCard guide={featured} />}
      <Suspense fallback={<BlogExplorerStatic guides={guides} listPage={listPage} />}>
        <BlogExplorer guides={guides} listPage={listPage} />
      </Suspense>
      {trek && <BlogTrekCallout trek={trek} />}
    </main>
  );
};
