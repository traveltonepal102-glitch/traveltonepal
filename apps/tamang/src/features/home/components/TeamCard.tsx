import { ArrowLink } from "@/components/shared/ArrowLink";
import { SiteImage } from "@/components/ui/SiteImage";
import type { TeamMember } from "@/features/about/types";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { SECTION_WORDS } from "../words/sectionWords";
import { TEAM_ID } from "./sectionIds";
import { TripHeading } from "./TripHeading";
import { CARD_LABEL } from "./tripStyles";

/**
 * "The people behind Tamang Heritage Trail" (the last card, in the design's language): the office team from People
 * (shown on About), each with their photo, role and where they work, and the way to the whole team on About us. Hidden
 * while empty.
 */
export const TeamCard = async ({ team }: { team: readonly TeamMember[] }) => {
  if (team.length === 0) return null;
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].team;

  return (
    <section aria-labelledby="team-h" id={TEAM_ID} className="card flex flex-col gap-4">
      <TripHeading id="team-h" eyebrow={words.eyebrow} title={words.title}>
        <p className="mt-2.5 text-muted">{words.text}</p>
      </TripHeading>
      <ul className="m-0 grid list-none grid-cols-3 gap-4 p-0 max-[799px]:grid-cols-2 max-[479px]:grid-cols-1">
        {team.map((person) => (
          <li key={person.id} className="overflow-hidden rounded-md border border-solid border-line">
            <div className="relative flex aspect-square items-center justify-center bg-sand font-display text-[28px] font-semibold text-mahogany">
              {person.photo ? <SiteImage image={person.photo} sizes="(min-width: 800px) 260px, 50vw" className="object-cover" /> : person.name.charAt(0)}
            </div>
            <div className="px-4 py-3.5">
              <p className="font-display text-[17px] leading-[1.3] font-semibold">{person.name}</p>
              <p className={CARD_LABEL}>{person.role}</p>
              {person.place && <p className="mt-1.5 text-[13px] text-muted">{person.place}</p>}
            </div>
          </li>
        ))}
      </ul>
      <ArrowLink href={routesOf(language).about} className="self-start">
        {words.link}
      </ArrowLink>
    </section>
  );
};
