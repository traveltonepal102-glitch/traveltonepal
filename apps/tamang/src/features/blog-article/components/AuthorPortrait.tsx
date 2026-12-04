import { SiteImage } from "@/components/ui/SiteImage";
import { initialsOf } from "@/features/blogs/blogsRows";

import type { BlogAuthor } from "../types";

const SIZES = {
  small: { box: "size-10 text-sm", sizes: "40px" },
  large: { box: "size-15 text-lg", sizes: "60px" },
} as const;

/** The author's photo in a sand circle (design: Article, byline and "Written by"), else their initials. */
export const AuthorPortrait = ({ author, size }: { author: BlogAuthor; size: keyof typeof SIZES }) => (
  <span className={`relative inline-flex flex-none items-center justify-center overflow-hidden rounded-full bg-sand font-display leading-none font-semibold text-muted ${SIZES[size].box}`}>
    {author.photo ? <SiteImage image={author.photo} sizes={SIZES[size].sizes} className="object-cover" /> : <span aria-hidden="true">{initialsOf(author.name)}</span>}
  </span>
);
