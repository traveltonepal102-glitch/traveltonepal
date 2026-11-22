import Link from "next/link";

import { buttonClass } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { CONTACT_SECTIONS } from "@/features/contact/sections";
import { ROUTES } from "@/lib/routes";

import { ABOUT_SECTIONS } from "../sections";
import type { TeamMember } from "../types";

/** The colours of the initial's square when a person has no photo, in turn. */
const INITIAL_TONES = ["bg-forest text-snow", "bg-sun text-night", "bg-forest-deep text-snow"] as const;

/** "Sikles, Kaski · 9 years · English, Nepali, Gurung": what is known of them. */
const detailsOf = ({ place, years, languages }: TeamMember) => [place, years > 0 && `${years} ${years === 1 ? "year" : "years"}`, languages.join(", ")].filter(Boolean).join(" · ");

type TeamSectionProps = { team: readonly TeamMember[]; heading: { title: string; text: string } };

/** The people (design: V2About): a card each with a square photo (or their initial), name, role and details, then "Trek with us". */
export const TeamSection = ({ team, heading }: TeamSectionProps) => (
  <section id={ABOUT_SECTIONS.team} aria-labelledby="team-h" className="py-12">
    <div className="wrap">
      <h2 id="team-h" className="section-heading">
        {heading.title || "The people who plan and lead your trek"}
      </h2>
      <p className="mt-1.5 text-muted">{heading.text || "Licensed guides from the hills around the trail, and a small office that answers your messages."}</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, index) => (
          <li key={member.id} className="card overflow-hidden">
            <div className={`relative flex aspect-square items-center justify-center ${member.photo ? "bg-line" : INITIAL_TONES[index % INITIAL_TONES.length]}`}>
              {member.photo ? (
                <SiteImage image={member.photo} sizes="(min-width: 1232px) 290px, (min-width: 1024px) 23vw, (min-width: 640px) 48vw, 100vw" className="object-cover" />
              ) : (
                <span aria-hidden="true" className="font-display text-[56px] leading-none font-bold">
                  {member.name.trim().charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="px-4 py-3.5">
              <h3 className="text-[17px] leading-[1.45]">{member.name}</h3>
              {member.role && <p className="text-fine font-bold text-sun-ink uppercase">{member.role}</p>}
              {detailsOf(member) && <p className="mt-1 text-fine text-muted">{detailsOf(member)}</p>}
            </div>
          </li>
        ))}
        <li className="card flex flex-col justify-center gap-2 border-tint-line bg-tint p-5">
          <p className="font-bold text-night">Trek with us</p>
          <p className="text-small text-muted">Tell us your dates and group; we suggest the right guide for you.</p>
          <Link href={`${ROUTES.contact}#${CONTACT_SECTIONS.plan}`} className={`${buttonClass("primary", "small")} self-start`}>
            Plan my trek
          </Link>
        </li>
      </ul>
    </div>
  </section>
);
