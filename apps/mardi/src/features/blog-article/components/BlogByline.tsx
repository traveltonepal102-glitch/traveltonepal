import type { BlogArticle } from "../types";
import { PersonAvatar } from "./PersonAvatar";
import { ShareButton } from "./ShareButton";

/**
 * Who wrote the blog and their job, who checked it, when and how long it takes to read (and a later update), between
 * hairlines with the Share button (design: the byline row).
 */
export const BlogByline = ({ blog }: { blog: BlogArticle }) => {
  const { title, author, checker, publishedOn, publishedLabel, updatedOn, updatedLabel, updatedLine, readMinutes } = blog;

  return (
    <div className="mt-4.5 flex flex-wrap items-center justify-between gap-3 border-0 border-y border-solid border-rule-soft py-3.5">
      <div className="flex items-center gap-3">
        <PersonAvatar name={author.name} photo={author.photo} />
        <p className="text-[15px] leading-[1.4]">
          <strong className="block font-bold text-night">
            {author.name}
            {author.role && <span className="font-normal text-muted"> · {author.role}</span>}
          </strong>
          <span className="text-muted">
            {checker && `Checked by ${checker.name} · `}
            <time dateTime={publishedOn}>{publishedLabel}</time> · {readMinutes} min read
          </span>
          {(updatedOn || updatedLine) && (
            <span className="block font-semibold text-sun-ink">
              {updatedOn && (
                <>
                  Updated <time dateTime={updatedOn}>{updatedLabel}</time>
                </>
              )}
              {updatedOn && updatedLine && " · "}
              {updatedLine}
            </span>
          )}
        </p>
      </div>
      <ShareButton title={title} />
    </div>
  );
};
