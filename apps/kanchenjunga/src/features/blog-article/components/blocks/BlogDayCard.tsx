import type { GuideDay } from "@ttn/site-data/guideBlocks";

import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

/** One day of a trek in a blog (design: Article's key days): its number in a circle (red on the high point), title, text, time and height. */
export const BlogDayCard = async ({ day }: { day: GuideDay }) => {
  const language = await currentLanguage();
  const words = BLOG_BLOCK_WORDS[language];
  const { dayNumber, title, subtitle, duration, altitudeM, isHighPoint, body } = day;

  return (
    <li className={`flex gap-4.5 rounded-lg border border-solid bg-white px-5.5 py-5 max-sm:gap-3.5 max-sm:px-4 ${isHighPoint ? "border-rhodo" : "border-line"}`}>
      <span className={`flex size-13 flex-none flex-col items-center justify-center rounded-full leading-none text-white ${isHighPoint ? "bg-rhodo" : "bg-charcoal"}`}>
        <span className="text-[10px] tracking-[0.1em] uppercase">{words.day}</span>
        <strong className="text-lg">{dayNumber}</strong>
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-[19px]! leading-[1.4]!">{title}</h3>
        {subtitle && <p className="mt-1 text-[15px] leading-5.5 text-muted">{subtitle}</p>}
        <RichText doc={body} className="mt-2.5 flex flex-col gap-2 text-base leading-[1.6] text-text" headingLevel={4} />
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm leading-5 font-semibold text-muted">
          {duration && (
            <span className="inline-flex items-center gap-1.5">
              <TrailIcon name="clock" size={16} className="text-rhodo" />
              {duration}
            </span>
          )}
          {altitudeM > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <TrailIcon name="mountain" size={16} className="text-rhodo" />
              {formatAltitude(altitudeM, language)}
            </span>
          )}
          {isHighPoint && <span className="text-rhodo">{words.highPoint}</span>}
        </p>
      </div>
    </li>
  );
};
