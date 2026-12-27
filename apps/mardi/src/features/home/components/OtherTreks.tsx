import Link from "next/link";

import { outlineButton } from "@/components/ui/buttonStyles";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrekCard } from "../types";
import { PAGE_WORDS } from "../words/pageWords";
import { OtherTrekCard } from "./OtherTrekCard";

type OtherTreksProps = {
  /** The trek on this page (not listed: `treks` are the others). */
  current?: HomeTrekCard | null;
  /** The trek's "Similar treks" from its editor, else the website's other treks (`toSimilarTreks`). */
  treks: readonly HomeTrekCard[];
  /** The trek editor's heading and the line under it; blank = "Similar treks" and no line. */
  title?: string;
  intro?: string;
};

/**
 * The website's other treks on the paper band (design: Similar treks): a card each, three across on a laptop. Then
 * "View all treks". Hidden while there are none.
 */
export const OtherTreks = async ({ treks, title, intro }: OtherTreksProps) => {
  if (treks.length === 0) return null;
  const words = await localWords(PAGE_WORDS);

  return (
    <section aria-labelledby="other-treks-h" id="other-treks" className="mt-14 scroll-mt-18 bg-paper py-12">
      <div className="wrap">
        <h2 id="other-treks-h" className="section-heading">
          {title || words.otherTreks.title}
        </h2>
        {intro && <p className="m-0 mt-2 text-muted [--text-measure:none]">{intro}</p>}
        <ul className="m-0 mt-4.5 grid list-none gap-5 p-0 sm:grid-cols-2 min-[62.5625rem]:grid-cols-3">
          {treks.map((trek) => (
            <li key={trek.slug}>
              <OtherTrekCard trek={trek} />
            </li>
          ))}
        </ul>
        <Link href={(await localRoutes()).treks} className={`${outlineButton} mt-6`}>
          {(await localWords(NAV_WORDS)).allTreks}
        </Link>
      </div>
    </section>
  );
};
