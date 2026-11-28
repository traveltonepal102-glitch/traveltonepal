import Link from "next/link";

import { ArrowLink } from "@/components/shared/ArrowLink";
import { SiteImage } from "@/components/ui/SiteImage";
import { ROUTES, pagePath } from "@/lib/routes";

import type { HomeGuide } from "../types";
import { TripHeading } from "./TripHeading";

/**
 * "Read before you go" (design: Home, Langtang travel guides): the posts the trek picked in the trek editor (else the
 * website's featured and newest) as cards with their photo, topic and reading time, title and line, and "All travel
 * guides". Hidden while there are none.
 */
export const HomeGuides = ({ guides }: { guides: readonly HomeGuide[] }) => {
  if (guides.length === 0) return null;

  return (
    <section aria-labelledby="guides-read-h" id="travel-guides" className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <TripHeading id="guides-read-h" eyebrow="Langtang travel guides" title="Read before you go">
          <p className="mt-2 text-[15px] text-muted">Honest answers from our guides on difficulty, seasons, costs and the trail.</p>
        </TripHeading>
        <ArrowLink href={ROUTES.blogs}>All travel guides</ArrowLink>
      </div>
      <ul className="m-0 grid list-none grid-cols-3 gap-3.5 p-0 max-[799px]:grid-cols-1">
        {guides.map((guide) => (
          <li key={guide.slug} className="card group relative flex flex-col overflow-hidden p-0!">
            <div className="relative aspect-16/10 bg-sand">{guide.image && <SiteImage image={guide.image} sizes="(min-width: 800px) 270px, 100vw" className="object-cover" />}</div>
            <div className="flex flex-col gap-1.5 px-4 pt-3.5 pb-4.5">
              <span className="text-[11px] leading-[1.4] font-bold tracking-[0.14em] text-glacier-deep uppercase">{guide.meta ? `${guide.tag} · ${guide.meta.split(" · ").at(-1)}` : guide.tag}</span>
              {/* The link's ::after covers the card, so the whole card opens the guide. */}
              <Link href={pagePath(guide.slug)} className="font-display text-[17px] leading-[1.3] font-bold text-ink no-underline after:absolute after:inset-0 group-hover:text-rust">
                {guide.title}
              </Link>
              {guide.text && <p className="line-clamp-3 text-sm text-muted">{guide.text}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
