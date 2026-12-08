import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { AboutContent } from "../types";

type BeliefsOverviewProps = Pick<AboutContent, "listen" | "honest" | "flexible" | "openMind">;

/** What the company believes (design: "How we work"): four numbered cards, each leading to its own section. */
export const BeliefsOverview = async ({ listen, honest, flexible, openMind }: BeliefsOverviewProps) => {
  const all: { id: string; icon: TrailIconName; title: string; text: string; link: string }[] = [
    { id: ABOUT_SECTIONS.listen, icon: "users", ...listen.card },
    { id: ABOUT_SECTIONS.honest, icon: "shield", ...honest.card },
    { id: ABOUT_SECTIONS.flexible, icon: "route", ...flexible.card },
    { id: ABOUT_SECTIONS.openMind, icon: "globe", ...openMind.card },
  ];
  const cards = all.filter((card) => card.title);
  if (cards.length === 0) return null;
  const { beliefs: words } = await localWords(ABOUT_WORDS);

  return (
    <section id={ABOUT_SECTIONS.beliefs} aria-labelledby="beliefs-h" className="wrap py-11 md:py-16">
      <div className="mx-auto flex max-w-180 flex-col items-center gap-3.5 text-center">
        <p className="eyebrow eyebrow-peak">{words.eyebrow}</p>
        <h2 id="beliefs-h">{words.heading}</h2>
      </div>
      <ul className="mt-11 grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, index) => (
          <li key={card.id}>
            <a
              href={`#${card.id}`}
              className="flex h-full flex-col gap-3.5 rounded-lg border border-solid border-line bg-white p-7 text-text no-underline transition-[transform,box-shadow] hover:-translate-y-1 hover:text-text hover:shadow-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="flex items-center justify-between">
                <span aria-hidden="true" className="inline-flex size-12 items-center justify-center rounded-brand bg-rhodo-tint text-rhodo">
                  <TrailIcon name={card.icon} size={24} />
                </span>
                <span aria-hidden="true" className="text-[30px] leading-none font-bold text-line">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="text-[21px] leading-7 font-bold text-charcoal">{card.title}</span>
              {card.text && <span className="flex-1 text-base leading-[1.6] text-muted">{card.text}</span>}
              {card.link && (
                <span className="mt-auto inline-flex items-center gap-2 font-bold text-rhodo">
                  {card.link}
                  <TrailIcon name="arrow" size={18} />
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
