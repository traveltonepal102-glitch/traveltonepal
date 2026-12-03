import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { buttonClass } from "@/components/ui/buttonStyles";
import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeGuide } from "../types";
import { PAGE_WORDS } from "../words/pageWords";
import { HEADING_ROW } from "./contentStyles";
import { GuideFeatureCard } from "./GuideFeatureCard";
import { GuideMeta } from "./GuideMeta";

/** How many posts show beside the first one. */
const LISTED = 4;

/** One of the posts beside the first: a thumbnail, the topic and the title; the title's link covers the row. */
const GuideRow = ({ guide, language }: { guide: HomeGuide; language: SiteLanguage }) => (
  <li className="group relative flex gap-3.5 [--text-measure:none]">
    <span className="relative aspect-4/3 w-28 flex-none overflow-hidden rounded-lg bg-rule">{guide.image && <SiteImage image={{ ...guide.image, alt: "" }} sizes="112px" className="object-cover" />}</span>
    <div className="min-w-0">
      <GuideMeta guide={guide} isTopicOnly />
      <h3 lang={guide.language === language ? undefined : guide.language} className="m-0 mt-0.5 text-base leading-[1.35] font-bold">
        <Link href={guide.href} className="text-night no-underline after:absolute after:inset-0 group-hover:text-night group-hover:underline group-hover:underline-offset-3">
          {guide.title}
        </Link>
      </h3>
      <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={language} className="mt-1 inline-block" />
    </div>
  </li>
);

/**
 * "Read before you go" (design: Blog): the trek's picked posts, the first large and up to four more as rows beside it
 * (under it below 1001px), and the way to every post. Hidden while there are none. A post not translated into the page's
 * language links to its main language's page and says so.
 */
export const HomeGuides = async ({ guides }: { guides: readonly HomeGuide[] }) => {
  const [featured, ...rest] = guides;
  if (!featured) return null;
  const language = await currentLanguage();
  const words = PAGE_WORDS[language].guides;

  return (
    <section aria-labelledby="guides-h" id="blog" className="scroll-mt-18 py-12">
      <div className="wrap">
        <div className={HEADING_ROW}>
          <h2 id="guides-h" className="section-heading">
            {words.title}
          </h2>
          <Link href={routesOf(language).blogs} className={buttonClass("outline", "small")}>
            {words.all}
          </Link>
        </div>
        <div className="mt-4.5 grid items-start gap-8 min-[62.5625rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <GuideFeatureCard guide={featured} pageLanguage={language} />
          {rest.length > 0 && (
            <ol aria-label={words.more} className="m-0 flex list-none flex-col gap-3.5 p-0">
              {rest.slice(0, LISTED).map((guide) => (
                <GuideRow key={guide.mainSlug} guide={guide} language={language} />
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
};
