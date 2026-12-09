import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { BlogSearchBox } from "@/features/blogs/components/BlogSearchBox";
import type { SitePageTop } from "@/features/site-pages/types";
import { routesOf } from "@/lib/routes";

import type { TreksFact } from "../treksFacts";
import { TREKS_PAGE } from "../treksPageWords";

type TreksPageTopProps = { language: SiteLanguage; top: SitePageTop; facts: readonly TreksFact[] };

/**
 * The Treks page's top (decided 2026-12-09, after a stacked and a two-column version): one band on night with the
 * breadcrumb, label, title and intro from Pages › List pages, the treks at a glance (`treksFacts`) and, along its
 * bottom, "Planning your trek?" with the travel guides' search (it opens the guides with the results).
 */
export const TreksPageTop = ({ language, top, facts }: TreksPageTopProps) => {
  const words = TREKS_PAGE[language];
  const routes = routesOf(language);

  return (
    <section aria-labelledby="treks-h" className="bg-night text-on-night">
      <div className="wrap flex flex-col gap-4.5 pt-[clamp(40px,6vw,64px)]">
        <Breadcrumbs items={[{ label: words.home, href: routes.home }, { label: words.treks }]} isOnDark />
        {top.eyebrow && <p className="eyebrow text-panda!">{top.eyebrow}</p>}
        <h1 id="treks-h" className="max-w-200 text-[clamp(38px,4.8vw,60px)]! leading-none! text-snow!">
          {top.heading}
        </h1>
        {top.intro && <p className="max-w-150 text-lead text-on-night-muted">{top.intro}</p>}
        {facts.length > 0 && (
          <dl aria-label={words.factsLabel} className="mt-4 grid grid-cols-4 border-0 border-t border-solid border-night-line max-md:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end gap-1 border-0 border-solid border-night-line py-5 pr-4 max-md:even:border-l max-md:even:pl-4 max-md:nth-[n+3]:border-t md:not-first:border-l md:not-first:pl-6">
                <dt className="text-sm text-on-night-muted">{fact.label}</dt>
                <dd className="m-0 font-display text-[clamp(24px,2.6vw,32px)] leading-tight font-extrabold text-snow">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className="mt-2 border-0 border-t border-solid border-night-line bg-night-raised">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-6">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-1">
            <h2 className="text-lg! leading-snug! font-bold! text-snow!">{words.guidesHeading}</h2>
            <p className="text-sm text-on-night-muted">
              {words.guidesText}{" "}
              <Link href={routes.blogs} className="inline-flex items-center gap-1 font-bold whitespace-nowrap text-panda no-underline hover:text-snow">
                {words.allGuides}
                <TrailIcon name="arrow" size={14} />
              </Link>
            </p>
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] justify-end">
            <BlogSearchBox value="" />
          </div>
        </div>
      </div>
    </section>
  );
};
