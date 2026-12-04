import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { primaryButton } from "@/components/ui/buttonStyles";
import type { HomeTrekCard } from "@/features/home/types";
import { formatDays, formatUsd } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";

/**
 * "The trek" beside the article (design: Article, the card under "In this guide"): the guide's trek and its days on the
 * slab, its summary and price from the trek editor, and the way to its page (only when it has one).
 */
export const GuideTrekCard = async ({ trek }: { trek: HomeTrekCard }) => {
  const language = await currentLanguage();
  const words = BLOG_ARTICLE_WORDS[language];
  const price = trek.priceFromUsd !== null && words.fromPerPerson(formatUsd(trek.priceFromUsd, language, trek.currency));
  const line = [trek.summary, price].filter(Boolean).join(" ");

  return (
    <section aria-labelledby="guide-trek-h" className="overflow-hidden rounded-md border border-solid border-line bg-snow">
      <div className="slab flex flex-col gap-1 px-5 py-4.5 text-on-night">
        <p className="eyebrow text-xs text-rose">{words.theTrek}</p>
        <h2 id="guide-trek-h" lang={trek.language} className="text-[22px] leading-[1.25] text-snow">
          {trek.days ? `${trek.name}, ${formatDays(trek.days, language)}` : trek.name}
        </h2>
        <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />
      </div>
      {(line || trek.hasPage) && (
        <div className="flex flex-col gap-3 px-5 pt-4 pb-5">
          {line && (
            <p lang={trek.language} className="line-clamp-4 text-[15px] leading-normal text-muted">
              {line}
            </p>
          )}
          {trek.hasPage && (
            <Link href={trek.href} className={`${primaryButton} w-full`}>
              {words.seeTrek}
            </Link>
          )}
        </div>
      )}
    </section>
  );
};
