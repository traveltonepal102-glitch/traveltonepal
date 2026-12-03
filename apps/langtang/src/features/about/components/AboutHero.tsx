import Image from "next/image";
import Link from "next/link";

import { SiteImage } from "@/components/ui/SiteImage";
import type { SitePageTop } from "@/features/site-pages/types";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";

export type AboutStat = { value: string; label: string };

/**
 * The page top on Himalayan night (design: About, hero): breadcrumb, eyebrow, H1, intro and the company's numbers beside
 * the page's photo with the red panda in its corner, then the tail-stripe band.
 */
export const AboutHero = async ({ top, stats }: { top: SitePageTop; stats: readonly AboutStat[] }) => {
  const [{ breadcrumb }, routes] = await Promise.all([localWords(ABOUT_WORDS), localRoutes()]);
  return (
    <>
      <section aria-labelledby="about-h" className="bg-night text-snow">
        <div className="wrap flex flex-wrap items-center gap-10 py-[clamp(48px,7vw,88px)]">
          <div className="flex flex-[1_1_480px] flex-col gap-4.5">
            <nav aria-label={breadcrumb.label} className="text-sm text-on-night-muted">
              <ol className="m-0 flex list-none flex-wrap gap-2 p-0">
                <li>
                  <Link href={routes.home} className="text-on-night-muted no-underline hover:text-snow">
                    {breadcrumb.home}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{breadcrumb.page}</li>
              </ol>
            </nav>
            {top.eyebrow && <p className="eyebrow text-panda!">{top.eyebrow}</p>}
            <h1 id="about-h" className="text-display! leading-(--text-display--line-height)!">
              {top.heading}
            </h1>
            {top.intro && <p className="max-w-140 text-[19px] leading-relaxed text-on-night">{top.intro}</p>}
            {stats.length > 0 && (
              <dl className="m-0 flex flex-wrap gap-7 pt-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="text-sm text-on-night-muted">{stat.label}</dt>
                    <dd className="m-0 font-display text-[40px] leading-none font-extrabold text-panda">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {top.cover && (
            <figure className="relative m-0 aspect-5/4 flex-[1_1_460px] overflow-hidden rounded-lg bg-night-raised">
              <SiteImage image={top.cover} isPriority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-[50%_60%]" />
              <Image src="/brand/red-panda-keyline.png" alt="" width={116} height={128} sizes="64px" className="absolute bottom-4 left-4 size-16 object-contain" />
            </figure>
          )}
        </div>
      </section>
      <div aria-hidden="true" className="tail-stripe" />
    </>
  );
};
