import type { SiteImageSource } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";

import { ABOUT_SECTIONS } from "../sections";
import type { AboutContent } from "../types";

type SafetySectionProps = { safety: AboutContent["safety"]; photo?: SiteImageSource };

/**
 * The fur band (design: About, "We protect what we walk through"): the safety band of Pages › About, its eyebrow,
 * heading and facts as a checked list, beside a village photo from the page. Left out while it has no facts.
 */
export const SafetySection = async ({ safety, photo }: SafetySectionProps) => {
  if (safety.facts.length === 0) return null;
  const { safety: words } = await localWords(ABOUT_WORDS);
  return (
    <section id={ABOUT_SECTIONS.safety} aria-labelledby="safety-h" className="bg-fur py-[clamp(56px,8vw,96px)]">
      <div className="wrap flex flex-wrap items-center gap-10">
        <div className="flex flex-[1_1_420px] flex-col gap-4">
          <p className="eyebrow text-mahogany!">{safety.eyebrow || words.eyebrow}</p>
          <h2 id="safety-h">{safety.heading || words.heading}</h2>
          <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
            {safety.facts.map((fact) => (
              <li key={fact.title} className="flex items-start gap-3.5">
                <span aria-hidden="true" className="flex size-9 flex-none items-center justify-center rounded-full bg-night text-fur">
                  <TrailIcon name="check" size={18} />
                </span>
                <span className="pt-1">
                  <strong>{fact.title}</strong> {fact.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
        {photo && (
          <div className="relative aspect-16/10 flex-[1_1_440px] overflow-hidden rounded-lg bg-sand">
            <SiteImage image={photo} sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
};
