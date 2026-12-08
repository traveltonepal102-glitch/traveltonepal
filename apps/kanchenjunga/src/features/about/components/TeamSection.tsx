import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { TeamGroup, TeamMember } from "../types";
import { TeamMemberCard } from "./TeamMemberCard";

const GROUP_ICONS: Record<TeamGroup, TrailIconName> = { office: "home", guides: "mountain" };

/** The people, the office first, then the trekking guides, four across. A group with nobody in it is left out. */
export const TeamSection = async ({ team, heading }: { team: readonly TeamMember[]; heading: { title: string; text: string } }) => {
  const { team: words } = await localWords(ABOUT_WORDS);
  const groups = (["office", "guides"] as const).map((group) => ({ group, members: team.filter((member) => member.group === group) })).filter(({ members }) => members.length > 0);

  return (
    <section id={ABOUT_SECTIONS.team} aria-labelledby="team-h" className="wrap py-11 md:py-16">
      <SectionHeading id="team-h" eyebrow={words.eyebrow} title={heading.title || words.heading}>
        <p className="mt-0.5 max-w-160 text-base leading-6.75 text-text">{heading.text || words.text}</p>
      </SectionHeading>
      {groups.map(({ group, members }) => (
        <div key={group}>
          <h3 className="mt-8 mb-3 flex items-center gap-2 text-lg! leading-6!">
            <TrailIcon name={GROUP_ICONS[group]} size={20} className="text-rhodo" />
            {words[group]}
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member) => (
              <TeamMemberCard key={member.id} member={member} yearsLabel={words.yearsGuiding} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};
