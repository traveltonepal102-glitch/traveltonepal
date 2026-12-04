import type { GuidePerson } from "@ttn/site-data/guideBlocks";
import Link from "next/link";

import { outlineButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogAuthor as Author } from "../types";
import { AuthorPortrait } from "./AuthorPortrait";

/**
 * "Written by" (design: Article, the row between hairlines at the end): the author's photo in a sand circle, name, role
 * and the words about them, who checked the guide, and a way to ask them (our own team only, not a guest writer).
 */
export const BlogAuthor = async ({ author, checker }: { author: Author; checker?: GuidePerson }) => {
  const language = await currentLanguage();
  const words = BLOG_ARTICLE_WORDS[language];
  const about = [author.role, author.bio].filter(Boolean).join(". ");

  return (
    <aside aria-label={words.aboutAuthor} className="flex flex-wrap items-center gap-4 border-0 border-y border-solid border-line px-5.5 py-5">
      <AuthorPortrait author={author} size="large" />
      <div className="flex flex-[1_1_260px] flex-col text-[15px] leading-normal text-muted">
        <p className="font-display text-lg leading-[1.3] font-semibold text-ink">
          {words.writtenBy} {author.name}
        </p>
        {about && <p>{about}</p>}
        {checker && (
          <p className="mt-1 inline-flex items-start gap-1.5 text-sm">
            <TrailIcon name="check" size={16} className="mt-0.5 flex-none text-rust" />
            {words.checkedBy(checker.name)}
            {checker.role ? `, ${checker.role}` : ""}
          </p>
        )}
      </div>
      {author.isOurTeam && (
        <Link href={routesOf(language).contact} className={`${outlineButton} min-h-11`}>
          {words.ask(author.name.split(/\s+/)[0] ?? author.name)}
        </Link>
      )}
    </aside>
  );
};
