import type { ReactNode } from "react";

import { PersonAvatar } from "@/components/shared/PersonAvatar";
import { TrailIcon } from "@/components/ui/TrailIcon";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import type { BlogArticle } from "../types";

const Byline = ({ avatar, label, name, role }: { avatar: ReactNode; label: string; name: string; role: string }) => (
  <span className="flex items-center gap-3">
    {avatar}
    <span>
      {label} <strong className="font-semibold text-charcoal">{name}</strong>
      {role && (
        <>
          <br />
          {role}
        </>
      )}
    </span>
  </span>
);

/** Under the intro: who wrote the guide, the guide who checked it, and the season it was updated for (design: Article). */
export const BlogBylines = ({ blog }: { blog: BlogArticle }) => {
  const { author, checker, updatedLine } = blog;
  const words = BLOG_ARTICLE_WORDS[blog.language];
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 text-[15px] leading-5 text-muted">
      <Byline avatar={<PersonAvatar name={author.name} photo={author.photo} />} label={words.writtenBy} name={author.name} role={author.role} />
      {checker && <Byline avatar={<PersonAvatar name={checker.name} photo={checker.photo} tone="rhodo" />} label={words.checkedBy} name={checker.name} role={checker.role} />}
      {updatedLine && (
        <span className="flex items-center gap-2">
          <TrailIcon name="check" size={18} className="text-rhodo" />
          {updatedLine}
        </span>
      )}
    </div>
  );
};
