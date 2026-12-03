import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";

import { ABOUT_SECTIONS } from "../sections";
import type { TeamMember } from "../types";

/** The design's portrait shape: round with one square-ish corner, outlined in ink like the logo. */
const PORTRAIT = "relative flex size-30 flex-none items-center justify-center overflow-hidden rounded-[50%_50%_50%_8px] border-[2.5px] border-solid border-ink";

type TeamSectionProps = { team: readonly TeamMember[]; heading: { title: string; text: string } };

/**
 * "Our team" (design: About, team cards): each person's portrait (with their consent), name, role, home and languages,
 * the office first. The page leaves the section out while nobody is shown.
 */
export const TeamSection = async ({ team, heading }: TeamSectionProps) => {
  const { team: words } = await localWords(ABOUT_WORDS);
  return (
    <section id={ABOUT_SECTIONS.team} aria-labelledby="team-h" className="py-[clamp(56px,8vw,96px)]">
      <div className="wrap flex flex-col gap-7">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div className="flex max-w-160 flex-col gap-3">
            <p className="eyebrow">{words.eyebrow}</p>
            <h2 id="team-h">{heading.title || words.heading}</h2>
          </div>
          {heading.text && <p className="max-w-105 text-muted">{heading.text}</p>}
        </div>
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))]">
          {team.map((member) => (
            <li key={member.id} className="flex flex-col gap-3.5 rounded-lg border border-solid border-line bg-snow p-5.5">
              <span className={`${PORTRAIT} ${member.group === "office" ? "bg-fur" : "bg-mist"} text-muted`}>
                {member.photo ? <SiteImage image={member.photo} sizes="120px" className="object-cover" /> : <TrailIcon name="users" size={36} />}
              </span>
              <div className="flex flex-col gap-0.5">
                <h3 className="text-[21px]!">{member.name}</h3>
                {member.role && <p className="text-sm font-bold text-rust">{member.role}</p>}
              </div>
              {member.place && <p className="text-[15px] text-muted">{member.place}</p>}
              {member.languages.length > 0 && (
                <ul aria-label={words.speaks(member.name)} className="m-0 mt-auto flex list-none flex-wrap gap-1.5 p-0">
                  {member.languages.map((language) => (
                    <li key={language} className="rounded-full bg-mist px-2.5 py-0.5 text-[13px] font-bold text-glacier-deep">
                      {language}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
