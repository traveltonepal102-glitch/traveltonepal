import Link from "next/link";

import { SiteImage } from "@/components/ui/SiteImage";
import { pagePath } from "@/lib/routes";

import type { HomeGuide } from "../types";
import { GuideMeta } from "./GuideMeta";

/** The first blog post of "Read before you go", large (design: Read before you go): its photo, the meta line, title and summary. The title's link covers the card. */
export const GuideFeatureCard = ({ guide }: { guide: HomeGuide }) => (
  <article className="group relative flex flex-col gap-2.5 [--text-measure:none]">
    <div className="relative aspect-video overflow-hidden rounded-[10px] bg-rule">
      {guide.image && <SiteImage image={guide.image} sizes="(min-width: 1001px) 620px, 100vw" className="object-cover" />}
    </div>
    <GuideMeta guide={guide} />
    <h3 className="m-0 text-[22px] leading-[1.3] font-bold">
      {/* The link's ::after covers the card, so the whole card opens the post. */}
      <Link href={pagePath(guide.slug)} className="text-night no-underline after:absolute after:inset-0 group-hover:text-night group-hover:underline group-hover:underline-offset-3">
        {guide.title}
      </Link>
    </h3>
    {guide.text && <p className="m-0 text-small text-muted">{guide.text}</p>}
  </article>
);
