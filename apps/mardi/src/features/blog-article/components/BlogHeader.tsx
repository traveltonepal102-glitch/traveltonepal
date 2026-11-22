import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { BlogArticle } from "../types";
import { BlogByline } from "./BlogByline";
import { BlogFacts } from "./BlogFacts";

/**
 * The top of a blog (design: V2BlogPost): the topic and its "checked" chip, the Fraunces title and the lead, who wrote
 * and checked it and when (between hairlines, with Share), then the cover and the key facts.
 */
export const BlogHeader = ({ blog }: { blog: BlogArticle }) => {
  const { title, intro, image, topicLabel, highlightTag, facts } = blog;

  return (
    <header>
      <p className="flex flex-wrap items-center gap-2">
        <span className={`eyebrow text-sun-ink`}>{topicLabel}</span>
        {highlightTag && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-solid border-line bg-snow px-3 py-1 text-fine font-semibold text-text">
            <TrailIcon name="check" size={14} className="text-yes" />
            {highlightTag}
          </span>
        )}
      </p>
      <h1 className="mt-2.5">{title}</h1>
      {intro && <p className="mt-3 text-[19px] leading-[1.6] text-text-soft">{intro}</p>}
      <BlogByline blog={blog} />
      <div className="relative mt-5.5 aspect-video overflow-hidden rounded-xl bg-line">
        <SiteImage image={image} isPriority sizes="(min-width: 1232px) 780px, (min-width: 1024px) calc(100vw - 452px), 100vw" className="object-cover" />
      </div>
      <BlogFacts facts={facts} />
    </header>
  );
};
