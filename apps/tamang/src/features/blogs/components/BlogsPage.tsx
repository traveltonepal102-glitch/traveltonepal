import { Suspense } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { PlanBand } from "@/features/home/components/PlanBand";

import { blogTopics } from "../blogFiltering";
import { pickFeatured } from "../blogsRows";
import { blogsJsonLd } from "../seo";
import { getBlogsPage } from "../services/blogsRepository";
import { BlogExplorer, BlogExplorerStatic } from "./BlogExplorer";
import { BlogsHero } from "./BlogsHero";
import { BlogTrekCallout } from "./BlogTrekCallout";
import { FeaturedGuideCard } from "./FeaturedGuideCard";

/**
 * One page of the travel guides (design: Guides; `listPage`: 1 on /blogs, then /blogs/page/2…): the charcoal top from
 * Pages › Travel guides with "Start with these" and the search, the featured guide (first page only), every guide with
 * topics and pages, "Ready to walk it?" with the main trek, and the plan band. Search and topics follow the address's
 * query, which can't be known when the page is built, hence the Suspense with the page as built. Empty parts are left out.
 */
export const BlogsPage = async ({ listPage }: { listPage: number }) => {
  const page = await getBlogsPage();
  const { top, guides, startHere, trek } = page;
  const featured = listPage === 1 ? pickFeatured(guides) : undefined;
  // The featured guide is already the large card: "Start with these" names the others.
  const startList = startHere.filter((guide) => guide.slug !== featured?.slug);

  return (
    <main id="main">
      <JsonLd data={blogsJsonLd(page, listPage)} />
      <BlogsHero top={top} listPage={listPage} topics={blogTopics(guides).map((topic) => topic.id)} hasGuides={guides.length > 0} startHere={startList} />
      <div className="wrap flex flex-col gap-9 pt-10 pb-20">
        {featured && <FeaturedGuideCard guide={featured} />}
        <Suspense fallback={<BlogExplorerStatic guides={guides} listPage={listPage} />}>
          <BlogExplorer guides={guides} listPage={listPage} />
        </Suspense>
        {trek && <BlogTrekCallout trek={trek} />}
      </div>
      <PlanBand trekName={trek?.name} />
    </main>
  );
};
