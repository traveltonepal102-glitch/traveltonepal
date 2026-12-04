import type { SiteImageSource } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { AboutContent } from "../types";

type SafetySectionProps = { safety: AboutContent["safety"]; photo?: SiteImageSource };

/**
 * The safety band of Pages › About (not drawn in the design, kept in its look): its label, heading and facts as a
 * checked list beside a village photo from the page. Left out while it has no facts.
 */
export const SafetySection = async ({ safety, photo }: SafetySectionProps) => {
  if (safety.facts.length === 0) return null;
  const { safety: words } = await localWords(ABOUT_WORDS);
  return (
    <section id={ABOUT_SECTIONS.safety} aria-labelledby="safety-h" className="border-0 border-t border-solid border-line bg-snow">
      <div className="wrap grid items-center gap-14 py-16 min-[800px]:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="eyebrow">{safety.eyebrow || words.eyebrow}</p>
          <h2 id="safety-h">{safety.heading || words.heading}</h2>
          <ul className="m-0 flex list-none flex-col p-0">
            {safety.facts.map((fact) => (
              <li key={fact.title} className="flex items-start gap-3.5 border-0 border-b border-solid border-line-soft py-3.5">
                <span aria-hidden="true" className="flex size-8 flex-none items-center justify-center rounded-sm bg-rust text-snow">
                  <TrailIcon name="check" size={18} />
                </span>
                <span className="pt-0.5">
                  <strong className="font-display text-lg font-semibold">{fact.title}</strong> <span className="text-muted">{fact.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        {photo && (
          <div className="relative aspect-4/3 overflow-hidden rounded-md bg-sand">
            <SiteImage image={photo} sizes="(min-width: 800px) 600px, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
};
