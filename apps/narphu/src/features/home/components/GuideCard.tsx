import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomeGuide } from "../types";
import { SMALL_PART_WORDS } from "../words/clientWords";
import { GUIDE_TOPIC_ICONS } from "./guideTopicIcons";

type GuideCardProps = {
  guide: HomeGuide;
  /** The page's language: a blog not translated into it links to its main language's page and says so. */
  pageLanguage: SiteLanguage;
  isPriority?: boolean;
};

/** A travel guide: its photo with the topic on it, the title and "Read the blog". The whole card is the link. */
export const GuideCard = ({ guide, pageLanguage, isPriority = false }: GuideCardProps) => (
  <article className="group relative flex flex-col overflow-hidden rounded-[20px] border border-solid border-line bg-snow shadow-card transition-shadow hover:shadow-raised">
    <div className="relative aspect-4/3 overflow-hidden bg-maroon-tint">
      {guide.image && <SiteImage image={guide.image} isPriority={isPriority} sizes="(min-width: 1024px) 460px, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />}
      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs leading-4 font-semibold tracking-[0.06em] text-maroon uppercase">
        <TrailIcon name={GUIDE_TOPIC_ICONS[guide.topic] ?? "doc"} size={14} />
        {guide.tag}
      </span>
    </div>
    <div className="flex flex-1 flex-col gap-1.5 px-4.5 pt-4 pb-4.5">
      <OtherLanguageLabel itemLanguage={guide.language} pageLanguage={pageLanguage} className="self-start" />
      <h3 lang={guide.language === pageLanguage ? undefined : guide.language} className="text-[21px]! leading-6.75!">
        {/* The link's ::after covers the card, so the whole card opens the guide. */}
        <Link href={guide.href} className="text-ink no-underline after:absolute after:inset-0 group-hover:underline">
          {guide.title}
        </Link>
      </h3>
      {guide.text && (
        <p lang={guide.language === pageLanguage ? undefined : guide.language} className="text-[15px] leading-5.75">
          {guide.text}
        </p>
      )}
      <p className="text-sm leading-5 text-muted">{guide.meta}</p>
      <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1 pt-1.5 text-[15px] font-semibold text-maroon">
        {SMALL_PART_WORDS[pageLanguage].guideCard.read}
        <TrailIcon name="arrow" size={16} />
      </span>
    </div>
  </article>
);
