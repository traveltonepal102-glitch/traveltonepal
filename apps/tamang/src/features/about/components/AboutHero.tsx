import Image from "next/image";

import type { SitePageTop } from "@/features/site-pages/types";
import { localWords } from "@/lib/i18n/localWords";
import { SITE_NAME } from "@/lib/site";

import { ABOUT_WORDS } from "../aboutWords";

export type AboutStat = { value: string; label: string };

/**
 * The page top on charcoal (design: About, hero): label, H1 and intro from Pages › About with the company's numbers
 * under them, beside the light logo in a bordered box with the story of the stone roof; then the slab band.
 */
export const AboutHero = async ({ top, stats }: { top: SitePageTop; stats: readonly AboutStat[] }) => {
  const { logo, stats: words } = await localWords(ABOUT_WORDS);
  return (
    <section aria-labelledby="about-h" className="bg-night text-on-night">
      <div className="wrap grid items-center gap-14 py-[clamp(44px,6vw,80px)] min-[800px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex flex-col gap-5">
          {top.eyebrow && <p className="eyebrow text-rose">{top.eyebrow}</p>}
          <h1 id="about-h" className="text-[clamp(36px,5vw,56px)] leading-[1.06]">
            {top.heading}
          </h1>
          {top.intro && <p className="max-w-140 text-lead text-on-night-muted">{top.intro}</p>}
          {stats.length > 0 && (
            <dl aria-label={words.label} className="m-0 flex flex-wrap gap-x-10 gap-y-4 border-0 border-t border-solid border-night-line pt-5">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-sm text-on-night-muted">{stat.label}</dt>
                  <dd className="m-0 font-display text-[32px] leading-none font-light text-rose">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="flex flex-col items-center gap-4.5 rounded-md border border-solid border-night-line p-8">
          <Image src="/brand/logo-reversed.png" alt={logo.alt(SITE_NAME)} width={960} height={132} sizes="360px" className="block h-auto w-[min(100%,360px)]" />
          <p className="max-w-90 text-center text-[15px] text-on-night-muted">{logo.story}</p>
        </div>
      </div>
      <div aria-hidden="true" className="slab h-12" />
    </section>
  );
};
