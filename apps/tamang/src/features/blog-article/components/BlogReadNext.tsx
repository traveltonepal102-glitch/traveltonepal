import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { HomeGuide } from "@/features/home/types";
import { routesOf } from "@/lib/routes";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";

/**
 * "Read next" on white under the article (design: Article): up to three related guides as cream cards, each its photo,
 * topic and title, and the way to every guide.
 */
export const BlogReadNext = ({ guides, language }: { guides: readonly HomeGuide[]; language: SiteLanguage }) => {
  const words = BLOG_ARTICLE_WORDS[language];

  return (
    <section aria-labelledby="read-next-h" className="border-0 border-t border-solid border-line bg-snow">
      <div className="wrap flex flex-col gap-5 pt-12 pb-14">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 id="read-next-h" className="text-[clamp(24px,2.8vw,30px)]">
            {words.keepReading}
          </h2>
          <Link href={routesOf(language).blogs} className="inline-flex min-h-11 items-center gap-1.5 font-semibold">
            {words.allTravelGuides}
            <TrailIcon name="arrow" size={18} />
          </Link>
        </div>
        <ul className="m-0 grid list-none gap-4 p-0 min-[800px]:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link href={guide.href} className="flex h-full flex-col overflow-hidden rounded-md border border-solid border-line bg-paper text-ink no-underline hover:border-ink hover:text-ink">
                <span className="relative block aspect-16/10 bg-sand">
                  {guide.image && <SiteImage image={guide.image} sizes="(min-width: 1240px) 380px, (min-width: 800px) 31vw, 92vw" className="object-cover" />}
                </span>
                <span className="flex flex-col gap-2 px-5 pt-4.5 pb-5.5">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-xs leading-[1.4] font-semibold tracking-[0.2em] text-rust uppercase">{guide.tag}</span>
                    <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={language} />
                  </span>
                  <span lang={guide.language} className="font-display text-xl leading-[1.3] font-semibold">
                    {guide.title}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
