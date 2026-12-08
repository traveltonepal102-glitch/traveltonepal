import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeGuide } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { GuideFeatureCard } from "./GuideFeatureCard";

/**
 * "Read before you go" (design: Main): the first blog large, the next ones (up to four) as cards beside it, each card a
 * link. Hidden while there are none. A blog not translated into the page's language links to its main language's page
 * and says so.
 */
export const HomeGuides = async ({ guides }: { guides: readonly HomeGuide[] }) => {
  const [featured, ...rest] = guides;
  if (!featured) return null;
  const language = await currentLanguage();
  const words = CARD_WORDS[language].guides;

  return (
    <section aria-labelledby="guides-h" className="wrap flex flex-col gap-8 py-15 max-md:py-11">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="guides-h" eyebrow={words.eyebrow} title={words.title} />
        <Link href={routesOf(language).blogs} className="inline-flex min-h-11 items-center gap-2 font-semibold no-underline">
          {words.all}
          <TrailIcon name="arrow" size={16} />
        </Link>
      </div>
      <div className="flex flex-wrap items-stretch gap-4">
        <GuideFeatureCard guide={featured} pageLanguage={language} className="min-w-0 flex-[1.4_1_520px]" />
        {rest.length > 0 && (
          <ul className="m-0 flex min-w-0 flex-[1_1_420px] list-none flex-col gap-3 p-0">
            {rest.slice(0, 4).map((guide) => {
              const textLang = guide.language === language ? undefined : guide.language;
              return (
                <li key={guide.slug} className="group relative flex flex-1 gap-5 rounded-lg border border-solid border-line bg-white p-4 transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <span className="relative min-h-40 w-45 flex-none overflow-hidden rounded-brand bg-snow max-sm:min-h-28 max-sm:w-28">{guide.image && <SiteImage image={guide.image} sizes="(min-width: 640px) 180px, 112px" className="object-cover" />}</span>
                  <span className="flex min-w-0 flex-col gap-2.5">
                    <span className="text-xs leading-4 font-semibold tracking-[0.14em] text-rhodo uppercase">{guide.tag}</span>
                    {/* The link's ::after covers the card, so the whole card opens the blog. */}
                    <Link href={guide.href} lang={textLang} className="text-lg leading-6 font-bold text-charcoal no-underline after:absolute after:inset-0 group-hover:text-rhodo max-sm:text-base max-sm:leading-5.5">
                      {guide.title}
                    </Link>
                    {guide.text && (
                      <span lang={textLang} className="line-clamp-3 text-[15px] leading-6 text-muted max-sm:hidden">
                        {guide.text}
                      </span>
                    )}
                    <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={language} className="self-start" />
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};
