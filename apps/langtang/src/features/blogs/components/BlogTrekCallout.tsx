import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { primaryButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import type { HomeTrekCard } from "@/features/home/types";
import { formatDays, formatUsd } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { BLOGS_WORDS } from "../blogsWords";

/** "Ready to walk it?" under the list (design: Blog, trek call to action): the main trek on fur, with the way to its page. */
export const BlogTrekCallout = async ({ trek }: { trek: HomeTrekCard }) => {
  const language = await currentLanguage();
  const words = BLOGS_WORDS[language];

  return (
    <section aria-labelledby="blogs-trek-h" className="py-[clamp(48px,7vw,80px)]">
      <div className="wrap">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 rounded-lg bg-fur p-[clamp(24px,4vw,40px)]">
          {trek.image && (
            <span className="relative block aspect-4/3 w-full flex-[0_1_300px] overflow-hidden rounded-md">
              <SiteImage image={trek.image} sizes="(min-width: 700px) 300px, 92vw" className="object-cover" />
            </span>
          )}
          <div className="flex flex-[1_1_360px] flex-col gap-3">
            <p className="eyebrow text-mahogany!">{words.readyToWalk}</p>
            <h2 id="blogs-trek-h">{trek.days ? `${trek.name} · ${formatDays(trek.days, language)}` : trek.name}</h2>
            <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />
            <p className="text-[17px]">
              {words.privateTrek}
              {trek.priceFromUsd !== null && words.fromPerPerson(formatUsd(trek.priceFromUsd, language, trek.currency))}
            </p>
            <Link href={trek.href} className={`${primaryButton} self-start`}>
              {words.seeTrek}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
