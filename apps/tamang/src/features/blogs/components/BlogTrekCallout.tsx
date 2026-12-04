import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { primaryButton } from "@/components/ui/buttonStyles";
import { trekFacts } from "@/features/home/trekFacts";
import type { HomeTrekCard } from "@/features/home/types";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { BLOGS_WORDS } from "../blogsWords";

/** "Ready to walk it?" under the list (design: Guides, the last card): the main trek's name and facts, and the way to its page. */
export const BlogTrekCallout = async ({ trek }: { trek: HomeTrekCard }) => {
  const language = await currentLanguage();
  const words = BLOGS_WORDS[language];
  const facts = trekFacts(trek, language);

  return (
    <section aria-labelledby="blogs-trek-h" className="card flex flex-wrap items-center justify-between gap-5">
      <div className="flex max-w-160 flex-col gap-1.5">
        <h2 id="blogs-trek-h" className="text-2xl leading-[1.25]">
          {words.readyToWalk}
        </h2>
        <p lang={trek.language} className="text-muted">
          {facts ? `${trek.name}: ${facts}.` : trek.name} {words.privateTrek}
        </p>
        <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />
      </div>
      <Link href={trek.href} className={primaryButton}>
        {words.seeTrek}
      </Link>
    </section>
  );
};
