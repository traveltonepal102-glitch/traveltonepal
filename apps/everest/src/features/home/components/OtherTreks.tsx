import { getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { routesOf } from "@/lib/routes";

import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { OtherTrekCard } from "./OtherTrekCard";

type OtherTreksProps = {
  current: HomeTrekCard | null;
  treks: readonly HomeTrekCard[];
  /** The page's language: a trek not translated into it links to its German page and says so. */
  language: SiteLanguage;
  /** Blank: this design's words in the page's language. */
  eyebrow?: string;
  title?: string;
  /** The trek editor's line under the heading; blank = this design's own. */
  intro?: string;
};

/** The website's other treks (design: Other treks we guide): a wide card each, one under another, then a band to ask which fits. Hidden while there are none. */
export const OtherTreks = ({ treks, language, eyebrow, title, intro }: OtherTreksProps) => {
  if (treks.length === 0) return null;
  const words = CARD_WORDS[language].otherTreks;

  return (
    <section aria-labelledby="other-treks-h" id="other-treks" className="bg-ice">
      <div className="wrap flex flex-col gap-8 py-20 max-md:py-14">
        <SectionHeading id="other-treks-h" eyebrow={eyebrow || words.eyebrow} title={title || words.title}>
          <p className="m-0">{intro || words.text}</p>
        </SectionHeading>
        <div className="flex flex-col gap-5">
          {treks.map((trek) => (
            <OtherTrekCard key={trek.mainSlug} trek={trek} pageLanguage={language} />
          ))}
        </div>
        <Link href={routesOf(language).treks} className={`${outlineButton} self-center`}>
          {NAV_WORDS[language].allTreks}
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-solid border-glacier-line bg-glacier-tint px-6 py-5">
          <p className="m-0 flex max-w-none items-start gap-3.5">
            <span aria-hidden="true" className="inline-flex size-11 flex-none items-center justify-center rounded-xl bg-snow text-ocean">
              <TrailIcon name="route" size={20} />
            </span>
            <span className="flex flex-col">
              <strong className="text-lg leading-6 font-semibold text-ink">{words.notSure}</strong>
              <span>{words.notSureText}</span>
            </span>
          </p>
          <a href={getWhatsAppUrl(words.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
            <WhatsAppLogo />
            {words.ask}
          </a>
        </div>
      </div>
    </section>
  );
};
