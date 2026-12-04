import { SiteImage } from "@/components/ui/SiteImage";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { TeamMember } from "../types";

type TeamSectionProps = { team: readonly TeamMember[]; heading: { title: string; text: string } };

/**
 * "Our team" (design: About, team cards): the People shown on the About page, each with their photo (4:3, the slab
 * pattern while they have none), name, role and a line of their home and languages, the office first. The page leaves
 * the section out while nobody is shown.
 */
export const TeamSection = async ({ team, heading }: TeamSectionProps) => {
  const { team: words } = await localWords(ABOUT_WORDS);
  return (
    <section id={ABOUT_SECTIONS.team} aria-labelledby="team-h" className="wrap flex scroll-mt-5 flex-col gap-7 py-16">
      <div className="flex max-w-180 flex-col gap-2.5">
        <p className="eyebrow">{words.eyebrow}</p>
        <h2 id="team-h">{heading.title || words.heading}</h2>
        {heading.text && <p className="text-muted">{heading.text}</p>}
      </div>
      <ul className="m-0 grid list-none gap-5 p-0 min-[800px]:grid-cols-3">
        {team.map((member) => {
          const line = [member.place, member.languages.join(", ")].filter(Boolean).join(" · ");
          return (
            <li key={member.id} className="card flex flex-col overflow-hidden p-0!">
              <div className={`relative aspect-4/3 ${member.photo ? "bg-sand" : "slab"}`}>
                {member.photo && <SiteImage image={member.photo} sizes="(min-width: 800px) 400px, 100vw" className="object-cover object-[50%_30%]" />}
              </div>
              <div className="flex flex-col gap-1 px-5 pt-4.5 pb-5.5">
                <h3 className="text-xl leading-snug">{member.name}</h3>
                {member.role && <p className="font-display text-xs leading-snug font-semibold tracking-[0.2em] text-rust uppercase">{member.role}</p>}
                {line && <p className="pt-1.5 text-[15px] text-muted">{line}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
