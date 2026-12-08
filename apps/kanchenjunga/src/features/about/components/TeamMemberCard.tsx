import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { TeamMember } from "../types";

/** "Dil Kumar Limbu" → "DK": shown where a person has no photo. */
const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

type TeamMemberCardProps = { member: TeamMember; yearsLabel: (years: number) => string };

/** One person as a compact row: a round photo (else their initials, charcoal for the office, red for guides) beside their name, role, home and, for a guide, years and languages. */
export const TeamMemberCard = ({ member, yearsLabel }: TeamMemberCardProps) => {
  const meta = [member.yearsGuiding > 0 ? yearsLabel(member.yearsGuiding) : "", member.languages.join(", ")].filter(Boolean).join(" · ");
  return (
    <li className="flex items-center gap-4 rounded-lg border border-solid border-line bg-white p-4">
      {member.photo ? (
        <div className="relative size-18 flex-none overflow-hidden rounded-full bg-rhodo-tint">
          <SiteImage image={member.photo} sizes="72px" className="object-cover" />
        </div>
      ) : (
        <div aria-hidden="true" className={`flex size-18 flex-none items-center justify-center rounded-full text-[22px] font-bold tracking-[0.04em] text-white ${member.group === "office" ? "bg-charcoal" : "bg-rhodo"}`}>
          {initialsOf(member.name)}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-[17px] leading-5.5 font-bold text-charcoal">{member.name}</p>
        {member.role && <p className="mt-0.5 text-sm leading-5 font-semibold text-rhodo">{member.role}</p>}
        {member.place && (
          <p className="mt-1 flex items-center gap-1.5 text-[13px] leading-4.5 text-muted">
            <TrailIcon name="pin" size={14} className="flex-none" />
            {member.place}
          </p>
        )}
        {meta && <p className="mt-0.5 text-[13px] leading-4.5 text-muted">{meta}</p>}
      </div>
    </li>
  );
};
