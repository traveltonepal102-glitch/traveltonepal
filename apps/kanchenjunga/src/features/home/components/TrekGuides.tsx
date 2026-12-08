import type { SiteImageSource } from "@ttn/site-data/images";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek, HomeTrekGuide } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

type TrekGuidesProps = {
  guides: HomeTrek["guides"];
  /** A photo of the trek for beside the guides; without one, the first guide's own photo, if any. */
  photo?: SiteImageSource;
};

/** "18+ years guiding" → the number large and the words under it on the photo's badge; any other text stays whole. */
const EXPERIENCE = /^(\d+\+?)\s+(.+)$/;

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("");

const Chip = ({ icon, text }: { icon: TrailIconName; text: string }) => (
  <li className="inline-flex items-center gap-1.5 rounded-full bg-snow px-2.5 py-1.5 text-[13px] leading-4 font-semibold text-charcoal">
    <TrailIcon name={icon} size={16} className="text-rhodo" />
    {text}
  </li>
);

/** One guide (design: the guide card): portrait or initials, name and role, their words, then where they are from. */
const GuideCard = ({ guide, showsPhoto, showsExperience }: { guide: HomeTrekGuide; showsPhoto: boolean; showsExperience: boolean }) => (
  <article className="flex items-start gap-4.5 rounded-lg border border-solid border-line bg-white p-5.5 max-sm:gap-3.5 max-sm:p-4.5">
    <span className="relative inline-flex size-16 flex-none items-center justify-center overflow-hidden rounded-full bg-charcoal text-[22px] font-bold text-white max-sm:size-12 max-sm:text-lg">
      {showsPhoto && guide.photo ? <SiteImage image={guide.photo} sizes="64px" className="object-cover" /> : <span aria-hidden="true">{initialsOf(guide.name)}</span>}
    </span>
    <div className="flex min-w-0 flex-1 flex-col">
      <h3 className="text-xl! leading-6.5!">{guide.name}</h3>
      <p className="m-0 mt-1 text-[13px] leading-4.5 font-semibold tracking-[0.18em] text-rhodo uppercase">{guide.role}</p>
      {guide.quote && <blockquote className="m-0 mt-2.5 text-base leading-6.5 text-charcoal italic">“{guide.quote}”</blockquote>}
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
        {guide.home && <Chip icon="pin" text={guide.home} />}
        {guide.languages.length > 0 && <Chip icon="globe" text={guide.languages.join(", ")} />}
        {guide.certifications && <Chip icon="check" text={guide.certifications} />}
        {showsExperience && guide.experience && <Chip icon="clock" text={guide.experience} />}
      </ul>
    </div>
  </article>
);

/**
 * The guides who lead this trek (design: Main, "guide"): a photo with the guide's years on a red badge beside the
 * heading and a card per guide. Without any photo, the heading and the cards sit side by side.
 */
export const TrekGuides = async ({ guides, photo }: TrekGuidesProps) => {
  const words = (await localWords(SECTION_WORDS)).guides;
  const photoGuide = photo ? undefined : guides.team.find((guide) => guide.photo);
  const sidePhoto = photo ?? photoGuide?.photo;
  // The badge speaks for one guide: the one in the photo, or the only one.
  const badgeGuide = photoGuide ?? (guides.team.length === 1 ? guides.team[0] : undefined);
  const experience = sidePhoto && badgeGuide?.experience ? EXPERIENCE.exec(badgeGuide.experience) : null;

  const heading = (
    <SectionHeading id="guides-team-h" eyebrow={words.eyebrow} title={guides.heading}>
      {guides.intro && <p className="m-0 text-base leading-6.75 text-text">{guides.intro}</p>}
    </SectionHeading>
  );
  const cards = (
    <div className="flex flex-col gap-4">
      {guides.team.map((guide) => (
        <GuideCard key={guide.id} guide={guide} showsPhoto={guide !== photoGuide} showsExperience={!(sidePhoto && guide === badgeGuide)} />
      ))}
    </div>
  );

  return (
    <section aria-labelledby="guides-team-h" id="guides" className="flex flex-wrap items-center gap-x-12 gap-y-7">
      {sidePhoto ? (
        <>
          <figure className="relative m-0 aspect-5/4 min-w-0 flex-[0_1_560px] max-lg:flex-auto">
            <span className="absolute inset-0 overflow-hidden rounded-lg bg-snow">
              <SiteImage image={sidePhoto} sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </span>
            {badgeGuide?.experience && (
              <figcaption className="absolute -right-6 -bottom-7 rounded-lg bg-rhodo px-5.5 py-4.5 text-white shadow-raised max-lg:right-4 max-lg:-bottom-5">
                {experience ? <strong className="block text-[40px] leading-none font-bold">{experience[1]}</strong> : null}
                <span className="mt-1 block text-sm leading-5">{experience ? experience[2] : badgeGuide.experience}</span>
              </figcaption>
            )}
          </figure>
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
            {heading}
            {cards}
          </div>
        </>
      ) : (
        <>
          <div className="min-w-0 flex-[1_1_380px] self-start">{heading}</div>
          <div className="min-w-0 flex-[1.2_1_520px]">{cards}</div>
        </>
      )}
    </section>
  );
};
