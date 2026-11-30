import type { GuidePerson } from "@ttn/site-data/guideBlocks";
import Link from "next/link";

import { outlineButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { initialsOf } from "@/features/blogs/blogsRows";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogAuthor as Author } from "../types";

/**
 * "Written by" (design: Article, author box): the author's photo in the panda's rounded frame, name, role and the words
 * about them, who checked the guide, and a way to ask them (our own team only, not a guest writer).
 */
export const BlogAuthor = async ({ author, checker }: { author: Author; checker?: GuidePerson }) => {
  const language = await currentLanguage();
  const words = BLOG_ARTICLE_WORDS[language];
  return (
    <aside aria-label={words.aboutAuthor} className="flex flex-wrap items-center gap-4.5 rounded-lg border border-solid border-line bg-snow p-5.5">
      <span className="relative flex size-22 flex-none items-center justify-center overflow-hidden rounded-[50%_50%_50%_6px] border-[2.5px] border-solid border-ink bg-fur font-display text-2xl font-bold text-ink">
        {author.photo ? <SiteImage image={author.photo} sizes="88px" className="object-cover" /> : <span aria-hidden="true">{initialsOf(author.name)}</span>}
      </span>
      <div className="flex flex-[1_1_280px] flex-col gap-1">
        <p className="eyebrow text-[12px]!">{words.writtenBy}</p>
        <p className="font-display text-[21px] leading-tight font-bold text-ink">{author.name}</p>
        {(author.role || author.bio) && <p className="text-[15px] leading-[1.55] text-muted">{[author.role, author.bio].filter(Boolean).join(". ")}</p>}
        {checker && (
          <p className="mt-1 inline-flex items-start gap-1.5 text-sm leading-5 text-muted">
            <TrailIcon name="check" size={16} className="mt-0.5 flex-none text-rust" />
            {words.checkedBy(checker.name)}
            {checker.role ? `, ${checker.role}` : ""}
          </p>
        )}
      </div>
      {author.isOurTeam && (
        <Link href={routesOf(language).contact} className={`${outlineButton} min-h-11.5 text-[15px]`}>
          {words.ask(author.name.split(/\s+/)[0] ?? author.name)}
        </Link>
      )}
    </aside>
  );
};
