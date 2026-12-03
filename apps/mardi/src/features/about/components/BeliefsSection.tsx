import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";

import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { AboutBelief, AboutContent } from "../types";

const ICONS: Record<AboutBelief["id"], TrailIconName> = { listen: "users", honest: "check", flexible: "route", openMind: "leaf" };

type BeliefsSectionProps = Pick<AboutContent, "beliefs" | "safetyLine" | "safetyFacts">;

/** "What we believe" (design: V2About): the four beliefs as icon cards, and under them the safety facts on the dark strip. */
export const BeliefsSection = async ({ beliefs, safetyLine, safetyFacts }: BeliefsSectionProps) => {
  if (beliefs.length === 0 && safetyFacts.length === 0) return null;
  const words = (await localWords(ABOUT_WORDS)).beliefs;
  const rule = [safetyLine.lead, safetyLine.text].filter(Boolean).join(" ");

  return (
    <section id={ABOUT_SECTIONS.beliefs} aria-labelledby="beliefs-h" className="py-12">
      <div className="wrap">
        <h2 id="beliefs-h" className="section-heading">
          {words.heading}
        </h2>
        <p className="mt-1.5 text-muted">
          {beliefs.length === 4 && words.four}
          {rule}
        </p>
        {beliefs.length > 0 && (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {beliefs.map((belief) => (
              <li key={belief.id} className="card p-5">
                <span aria-hidden="true" className="icon-box">
                  <TrailIcon name={ICONS[belief.id]} size={20} />
                </span>
                <h3 className="mt-3 text-[17px] leading-[1.4]">{belief.title}</h3>
                {belief.text && <p className="mt-1 text-small text-muted">{belief.text}</p>}
              </li>
            ))}
          </ul>
        )}
        {safetyFacts.length > 0 && (
          <ul className="mt-4 grid overflow-hidden rounded-xl bg-night text-on-night md:grid-cols-3">
            {safetyFacts.map((fact) => (
              <li key={fact.title || fact.text} className="border-0 border-solid border-night-line px-5 py-4.5 max-md:not-last:border-b md:not-last:border-r">
                {fact.title && <p className="font-bold text-snow">{fact.title}</p>}
                {fact.text && <p className="text-small text-on-ink-label">{fact.text}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
