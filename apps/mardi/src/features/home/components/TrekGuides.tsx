import { SiteImage } from "@/components/ui/SiteImage";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek, HomeTrekGuide } from "../types";
import { TRUST_WORDS } from "../words/trustWords";
import { SECTION, SUBHEADING } from "./contentStyles";

/** Without a photo, the guide's initial on forest or sun, in turn (design: Your trek leaders). */
const INITIAL_LOOKS = ["bg-forest text-snow", "bg-sun text-night"] as const;

const GuideCard = async ({ guide, index }: { guide: HomeTrekGuide; index: number }) => {
  const { quote } = await localWords(TRUST_WORDS);
  const details = [guide.role, guide.experience, guide.languages.join(", ")].filter(Boolean);
  return (
    <li className="card flex gap-3.5 p-4">
      {guide.photo ? (
        <span className="relative size-14 flex-none overflow-hidden rounded-full bg-tint">
          <SiteImage image={guide.photo} sizes="56px" className="object-cover" />
        </span>
      ) : (
        <span aria-hidden="true" className={`inline-flex size-14 flex-none items-center justify-center rounded-full text-[22px] leading-none font-bold ${INITIAL_LOOKS[index % INITIAL_LOOKS.length]}`}>
          {guide.name.charAt(0)}
        </span>
      )}
      <div className="min-w-0 [--text-measure:none]">
        <h3 className={SUBHEADING}>{guide.name}</h3>
        {details.length > 0 && <p className="m-0 text-fine text-muted">{details.join(" · ")}</p>}
        {guide.quote && <blockquote className="m-0 mt-1.5 text-small text-text-soft">{quote(guide.quote)}</blockquote>}
      </div>
    </li>
  );
};

/** The guides who lead this trek (design: Your trek leaders): the editor's heading and line, then a card each, two across. */
export const TrekGuides = ({ guides }: { guides: HomeTrek["guides"] }) =>
  guides.team.length > 0 && (
    <section aria-labelledby="guides-team-h" id="guides" className={SECTION}>
      <h2 id="guides-team-h" className="section-heading">
        {guides.heading}
      </h2>
      {guides.intro && <p className="m-0 mt-2 text-muted [--text-measure:none]">{guides.intro}</p>}
      <ul className="m-0 mt-3.5 grid list-none gap-3 p-0 sm:grid-cols-2">
        {guides.team.map((guide, index) => (
          <GuideCard key={guide.id} guide={guide} index={index} />
        ))}
      </ul>
    </section>
  );
