import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { outlineButton, outlineOnDarkButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { CompareTreks } from "./CompareTreks";
import { OtherTrekCard } from "./OtherTrekCard";

type OtherTreksProps = {
  current: HomeTrekCard | null;
  /** The trek's "Similar treks" from its editor, else the website's other treks (`toSimilarTreks`). */
  treks: readonly HomeTrekCard[];
  eyebrow?: string;
  /** Blank: the page's own words (the trek editor's heading when typed). */
  title?: string;
  /** The trek editor's line under the heading; blank = the page's own. */
  intro?: string;
};

/**
 * The website's other treks on warm stone, a card to ask for advice, and the comparison. Hidden while there are none.
 * Without `eyebrow` and `title`, the home page's words in the page's language.
 */
export const OtherTreks = async ({ current, treks, eyebrow, title, intro }: OtherTreksProps) => {
  if (treks.length === 0) return null;
  const words = (await localWords(CARD_WORDS)).otherTreks;

  return (
    <section aria-labelledby="other-treks-h" id="other-treks" className="bg-stone">
      <div className="wrap flex flex-col gap-8 py-20 max-md:py-14">
        <SectionHeading id="other-treks-h" eyebrow={eyebrow ?? words.eyebrow} title={title || words.title}>
          <p className="max-w-160">{intro || words.text}</p>
        </SectionHeading>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 max-sm:grid-cols-1">
          {treks.map((trek) => (
            <OtherTrekCard key={trek.slug} trek={trek} />
          ))}
          <article className="flex flex-col justify-between gap-5 rounded-2xl bg-forest-deep p-7 text-snow">
            <div className="flex flex-col gap-3">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-white/10 text-saffron">
                <TrailIcon name="route" size={24} />
              </span>
              <h3 className="text-2xl! leading-7.5! text-snow!">{words.notSure}</h3>
              <p className="text-base leading-6.25 text-on-forest-muted">{words.notSureText}</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <a href={getWhatsAppUrl(words.whatsAppMessage)} rel="nofollow" className={whatsAppButton}>
                <WhatsAppLogo />
                {words.ask}
              </a>
              {current && (
                <a href="#compare" className={outlineOnDarkButton}>
                  {words.compare}
                </a>
              )}
            </div>
          </article>
        </div>
        <Link href={(await localRoutes()).treks} className={`${outlineButton} self-center`}>
          {(await localWords(NAV_WORDS)).allTreks}
        </Link>
        {current && <CompareTreks current={current} others={treks} />}
      </div>
    </section>
  );
};
