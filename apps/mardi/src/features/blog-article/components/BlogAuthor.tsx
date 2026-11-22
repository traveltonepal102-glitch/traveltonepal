import type { BlogAuthor as Author } from "../types";
import { PersonAvatar } from "./PersonAvatar";

/** "About the author" under the blog (design: above a hairline): who wrote it, their job and a few words about them. */
export const BlogAuthor = ({ author }: { author: Author }) => (
  <section aria-labelledby="blog-author-h" className="mt-6 flex gap-4 border-0 border-t border-solid border-rule-soft pt-6">
    <PersonAvatar name={author.name} photo={author.photo} size="large" />
    <div>
      <h2 id="blog-author-h" className="eyebrow">
        About the author
      </h2>
      <p className="mt-0.5 font-bold text-night">
        {author.name}
        {author.role && `, ${author.role}`}
      </p>
      {author.bio && <p className="mt-1 text-small text-muted">{author.bio}</p>}
    </div>
  </section>
);
