import { Suspense } from "react";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import type { SitePageTop } from "@/features/site-pages/types";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { BLOGS_WORDS } from "../blogsWords";
import type { BlogListItem } from "../types";
import { BlogSearch } from "./BlogSearch";
import { BlogSearchBox } from "./BlogSearchBox";
import { StartHereList } from "./StartHereList";

type BlogsHeroProps = {
  top: SitePageTop;
  /** The page of the list (1 on /blogs): after the first, a breadcrumb says which. */
  listPage: number;
  /** The topics' ids, for the search that keeps them in the address. */
  topics: readonly string[];
  hasGuides: boolean;
  startHere: readonly BlogListItem[];
};

/**
 * The charcoal top of the travel guides (design: Guides): the label, title and intro from Pages › Travel guides (with a
 * breadcrumb on /blogs/page/2…), and beside them "New here? Start with these" over the search; then the slab band. The
 * search follows the address's query, unknown while the page is built, hence the Suspense with an empty box.
 */
export const BlogsHero = async ({ top, listPage, topics, hasGuides, startHere }: BlogsHeroProps) => {
  const [words, routes] = await Promise.all([localWords(BLOGS_WORDS), localRoutes()]);

  return (
    <section aria-labelledby="blogs-h" className="bg-night text-on-night">
      <div className="wrap grid items-end gap-x-14 gap-y-8 pt-[clamp(40px,6vw,72px)] pb-[clamp(36px,5vw,56px)] min-[800px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex flex-col gap-4.5">
          {listPage > 1 && (
            <Breadcrumbs
              isOnDark
              items={[
                { label: words.home, href: routes.home },
                { label: words.travelGuides, href: routes.blogs },
                { label: words.pageCrumb(listPage) },
              ]}
            />
          )}
          <p className="eyebrow text-rose">{top.eyebrow || words.travelGuides}</p>
          <h1 id="blogs-h" className="text-[clamp(34px,4.6vw,54px)] leading-[1.06] text-on-night">
            {top.heading}
          </h1>
          {top.intro && <p className="max-w-140 text-lead text-on-night-muted">{top.intro}</p>}
        </div>
        {(startHere.length > 0 || hasGuides) && (
          <div className="flex flex-col gap-7">
            {startHere.length > 0 && <StartHereList guides={startHere} />}
            {hasGuides && (
              <Suspense fallback={<BlogSearchBox value="" />}>
                <BlogSearch topics={topics} />
              </Suspense>
            )}
          </div>
        )}
      </div>
      <div aria-hidden="true" className="slab h-10" />
    </section>
  );
};
