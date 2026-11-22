import Link from "next/link";

import { SiteImage } from "@/components/ui/SiteImage";
import { pagePath } from "@/lib/routes";

import type { BlogListPost } from "../types";

type BlogPostCardProps = {
  post: BlogListPost;
  /** "full" in the blog list (with the summary and author), "short" under a blog ("Keep reading": photo, topic and title). */
  detail?: "full" | "short";
  isPriority?: boolean;
};

/** A blog in a grid (design: `.postcard`): its photo, topic and reading time, the title and (in full) the summary and who wrote it. The whole card is the link. */
export const BlogPostCard = ({ post, detail = "full", isPriority = false }: BlogPostCardProps) => (
  <article className={`card group relative flex h-full flex-col overflow-hidden`}>
    <div className="relative aspect-16/10 bg-line">
      {post.image && <SiteImage image={post.image} isPriority={isPriority} sizes="(min-width: 1232px) 380px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw" className="object-cover" />}
    </div>
    <div className="flex flex-1 flex-col gap-1.5 px-4 pt-3.5 pb-4.5">
      <p className="text-fine text-muted">
        <strong className="font-bold text-sun-ink uppercase">{post.tag}</strong> · {post.readMinutes} min read
      </p>
      <h3 className={`${detail === "full" ? "text-lg" : "text-[17px]"}`}>
        {/* The link's ::after covers the card, so the whole card opens the blog. */}
        <Link href={pagePath(post.slug)} className="text-night no-underline after:absolute after:inset-0 group-hover:text-night group-hover:underline group-hover:underline-offset-3">
          {post.title}
        </Link>
      </h3>
      {detail === "full" && post.text && <p className="text-small text-muted">{post.text}</p>}
      {detail === "full" && post.author && <p className="mt-auto border-0 border-t border-solid border-rule-soft pt-2.5 text-fine text-muted">{post.author}</p>}
    </div>
  </article>
);
