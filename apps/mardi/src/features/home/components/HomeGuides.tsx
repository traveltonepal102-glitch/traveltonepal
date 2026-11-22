import Link from "next/link";

import { buttonClass } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { ROUTES, pagePath } from "@/lib/routes";

import type { HomeGuide } from "../types";
import { HEADING_ROW } from "./contentStyles";
import { GuideFeatureCard } from "./GuideFeatureCard";
import { GuideMeta } from "./GuideMeta";

/** How many posts show beside the first one. */
const LISTED = 4;

/** One of the posts beside the first: a thumbnail, the topic and the title; the title's link covers the row. */
const GuideRow = ({ guide }: { guide: HomeGuide }) => (
  <li className="group relative flex gap-3.5 [--text-measure:none]">
    <span className="relative aspect-4/3 w-28 flex-none overflow-hidden rounded-lg bg-rule">{guide.image && <SiteImage image={{ ...guide.image, alt: "" }} sizes="112px" className="object-cover" />}</span>
    <div className="min-w-0">
      <GuideMeta guide={guide} isTopicOnly />
      <h3 className="m-0 mt-0.5 text-base leading-[1.35] font-bold">
        <Link href={pagePath(guide.slug)} className="text-night no-underline after:absolute after:inset-0 group-hover:text-night group-hover:underline group-hover:underline-offset-3">
          {guide.title}
        </Link>
      </h3>
    </div>
  </li>
);

/**
 * "Read before you go" (design: Blog): the trek's picked posts, the first large and up to four more as rows beside it
 * (under it below 1001px), and the way to every post. Hidden while there are none.
 */
export const HomeGuides = ({ guides }: { guides: readonly HomeGuide[] }) => {
  const [featured, ...rest] = guides;
  if (!featured) return null;

  return (
    <section aria-labelledby="guides-h" id="blog" className="scroll-mt-18 py-12">
      <div className="wrap">
        <div className={HEADING_ROW}>
          <h2 id="guides-h" className="section-heading">
            Read before you go
          </h2>
          <Link href={ROUTES.blogs} className={buttonClass("outline", "small")}>
            All blog posts
          </Link>
        </div>
        <div className="mt-4.5 grid items-start gap-8 min-[62.5625rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <GuideFeatureCard guide={featured} />
          {rest.length > 0 && (
            <ol aria-label="More blog posts" className="m-0 flex list-none flex-col gap-3.5 p-0">
              {rest.slice(0, LISTED).map((guide) => (
                <GuideRow key={guide.slug} guide={guide} />
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
};
