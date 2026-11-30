import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { buttonClass } from "@/components/ui/buttonStyles";
import { BlogPostCard } from "@/features/blogs/components/BlogPostCard";
import type { BlogListPost } from "@/features/blogs/types";
import { routesOf } from "@/lib/routes";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";

/** "Keep reading" (design: the paper band under the blog): three related blogs and the way to all of them. */
export const BlogKeepReading = ({ posts, language }: { posts: readonly BlogListPost[]; language: SiteLanguage }) => {
  const words = BLOG_ARTICLE_WORDS[language];
  return (
    <section aria-labelledby="keep-reading-h" className="border-0 border-t border-solid border-rule bg-paper pt-11 pb-14">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="keep-reading-h" className="section-heading">
            {words.keepReading}
          </h2>
          <Link href={routesOf(language).blogs} className={buttonClass("outline", "small")}>
            {words.allPosts}
          </Link>
        </div>
        <ul className="mt-4.5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.mainSlug}>
              <BlogPostCard post={post} pageLanguage={language} detail="short" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
