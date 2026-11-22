import Link from "next/link";

import { buttonClass } from "@/components/ui/buttonStyles";
import { BlogPostCard } from "@/features/blogs/components/BlogPostCard";
import type { BlogListPost } from "@/features/blogs/types";
import { ROUTES } from "@/lib/routes";

/** "Keep reading" (design: the paper band under the blog): three related blogs and the way to all of them. */
export const BlogKeepReading = ({ posts }: { posts: readonly BlogListPost[] }) => (
  <section aria-labelledby="keep-reading-h" className="border-0 border-t border-solid border-rule bg-paper pt-11 pb-14">
    <div className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="keep-reading-h" className="section-heading">
          Keep reading
        </h2>
        <Link href={ROUTES.blogs} className={buttonClass("outline", "small")}>
          All blog posts
        </Link>
      </div>
      <ul className="mt-4.5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <BlogPostCard post={post} detail="short" />
          </li>
        ))}
      </ul>
    </div>
  </section>
);
