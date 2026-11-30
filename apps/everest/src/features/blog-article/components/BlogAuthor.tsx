import type { GuidePerson } from "@ttn/site-data/guideBlocks";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogAuthor as Author } from "../types";

type BlogAuthorProps = { author: Author; checker?: GuidePerson; words: (typeof BLOG_ARTICLE_WORDS)["de"] };

/** Who wrote the blog, and who checked it, in the page's language (`words`). */
export const BlogAuthor = ({ author, checker, words }: BlogAuthorProps) => (
  <aside aria-label={words.aboutAuthor} className="flex flex-col gap-4 rounded-2xl border border-solid border-line p-5 sm:flex-row sm:items-start">
    <span className="relative flex size-18 flex-none items-center justify-center overflow-hidden rounded-full bg-ocean-tint text-ocean">
      {author.photo ? <SiteImage image={author.photo} sizes="72px" className="object-cover" /> : <TrailIcon name="users" size={30} />}
    </span>
    <div className="flex flex-col gap-1">
      <p className="text-sm leading-5 text-muted">{words.writtenBy}</p>
      <p className="font-display text-xl leading-6.5 font-semibold text-ink">{author.name}</p>
      {author.role && <p className="text-[15px] leading-5.5 font-semibold text-ocean">{author.role}</p>}
      {author.bio && <p className="mt-1 text-[15px] leading-5.75">{author.bio}</p>}
      {checker && (
        <p className="mt-1 inline-flex items-start gap-1.5 text-sm leading-5 text-muted">
          <TrailIcon name="check" size={16} className="mt-0.5 flex-none text-ocean" />
          {words.checkedBy(checker.name)}
          {checker.role ? `, ${checker.role}` : ""}
        </p>
      )}
    </div>
  </aside>
);
