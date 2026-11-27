import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { ROUTES, pagePath } from "@/lib/routes";

import type { HomeGuide } from "../types";

/**
 * "Read before you go" (design: Home, travel guides): the posts the trek picked in the trek editor (else the website's
 * featured and newest), each a card with its photo, topic, title and line. Hidden while there are none.
 */
export const HomeGuides = ({ guides }: { guides: readonly HomeGuide[] }) => {
  if (guides.length === 0) return null;

  return (
    <section aria-labelledby="guides-read-h" id="blog" className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <SectionHeading id="guides-read-h" eyebrow="Langtang travel guides" title="Read before you go">
          <p className="text-muted">Honest answers from our guides on difficulty, seasons, costs and the trail.</p>
        </SectionHeading>
        <Link href={ROUTES.blogs} className="inline-flex min-h-11 items-center gap-1.5 font-bold">
          All travel guides
          <TrailIcon name="arrow" size={18} />
        </Link>
      </div>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 p-0">
        {guides.map((guide) => (
          <li key={guide.slug} className="group relative flex flex-col overflow-hidden rounded-lg border border-solid border-line bg-snow">
            <div className="relative aspect-16/10 bg-sand">{guide.image && <SiteImage image={guide.image} sizes="(min-width: 1240px) 380px, (min-width: 700px) 50vw, 100vw" className="object-cover" />}</div>
            <div className="flex flex-col gap-2 px-5.5 pt-5 pb-6">
              <span className="eyebrow text-glacier-deep!">{guide.meta ? `${guide.tag} · ${guide.meta.split(" · ").at(-1)}` : guide.tag}</span>
              {/* The link's ::after covers the card, so the whole card opens the guide. */}
              <Link href={pagePath(guide.slug)} className="font-display text-[22px] leading-[1.25] font-bold text-ink no-underline after:absolute after:inset-0 group-hover:text-rust">
                {guide.title}
              </Link>
              {guide.text && <p className="text-[15px] text-muted">{guide.text}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
