import { PersonAvatar } from "@/components/shared/PersonAvatar";

import type { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogAuthor as Author } from "../types";

type BlogAuthorProps = { author: Author; words: (typeof BLOG_ARTICLE_WORDS)["en"] };

/** "About the author" under the guide (design: Article): their photo or initials, name and role, and their words about themselves. */
export const BlogAuthor = ({ author, words }: BlogAuthorProps) => (
  <aside aria-label={words.aboutAuthor} className="flex items-start gap-4.5 rounded-lg border border-solid border-line p-5 sm:p-6.5">
    <PersonAvatar name={author.name} photo={author.photo} size={64} />
    <div className="min-w-0">
      <p className="text-[13px] leading-4.5 font-semibold tracking-[0.18em] text-muted uppercase">{words.aboutAuthor}</p>
      <p className="mt-1.5 text-xl leading-6.5 font-bold text-charcoal">
        {author.name}
        {author.role && ` · ${author.role}`}
      </p>
      {author.bio && <p className="mt-2 text-base leading-[1.6]">{author.bio}</p>}
    </div>
  </aside>
);
