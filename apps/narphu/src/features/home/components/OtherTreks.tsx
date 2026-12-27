import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";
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
 * The website's other treks (design: Other treks we guide): a wide card each, one under another, then a band to ask which
 * fits. The eyebrow and title default to the page's language's words. Hidden while there are none.
 */
export const OtherTreks = async ({ treks, eyebrow, title, intro }: OtherTreksProps) => {
  if (treks.length === 0) return null;
  const words = (await localWords(CARD_WORDS)).otherTreks;

  return (
    <section aria-labelledby="other-treks-h" id="other-treks" className="bg-cream">
      <div className="wrap flex flex-col gap-8 py-10 max-md:py-8">
        <SectionHeading id="other-treks-h" eyebrow={eyebrow ?? words.eyebrow} title={title || words.title}>
          <p className="m-0">{intro || words.text}</p>
        </SectionHeading>
        <div className="flex flex-col gap-5">
          {treks.map((trek) => (
            <OtherTrekCard key={trek.slug} trek={trek} />
          ))}
        </div>
        <Link href={(await localRoutes()).treks} className={`${outlineButton} self-center`}>
          {(await localWords(NAV_WORDS)).allTreks}
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-solid border-saffron-line bg-saffron-tint px-6 py-5">
          <p className="m-0 flex max-w-none items-start gap-3.5">
            <span aria-hidden="true" className="inline-flex size-11 flex-none items-center justify-center rounded-xl bg-snow text-maroon">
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
