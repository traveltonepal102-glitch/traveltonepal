import { ArrowLink } from "@/components/shared/ArrowLink";
import { ClampedText } from "@/components/shared/ClampedText";
import { SiteImage } from "@/components/ui/SiteImage";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeCompany } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS, TEAM_ID } from "./sectionIds";
import { TripHeading } from "./TripHeading";

type StoryCardProps = {
  company: HomeCompany;
  /** Whether the page has the team card to link to; else "Meet the team" goes to About us. */
  hasTeam: boolean;
};

/**
 * "Why we only trek Langtang" (design: Home, our story): the founder's photo beside the story from Pages › About,
 * folded after four lines, their name and role, then the founder's goals as three tiles. Left out without a founder.
 */
export const StoryCard = async ({ company, hasTeam }: StoryCardProps) => {
  const { founder, storyTeaser, goals } = company;
  if (!founder || !storyTeaser) return null;
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].story;
  const paragraphs = storyTeaser.split(/\n\s*\n|\r?\n/).filter((paragraph) => paragraph.trim());

  return (
    <section aria-labelledby="story-h" id={SECTION_IDS.founder} className="card flex flex-col gap-5">
      <TripHeading id="story-h" eyebrow={words.eyebrow} title={words.title} />
      <div className="grid grid-cols-[150px_minmax(0,1fr)] items-start gap-6 max-[599px]:grid-cols-1">
        {founder.photo && (
          <div className="relative aspect-4/5 w-full max-w-50 overflow-hidden rounded-[10px] bg-sand">
            <SiteImage image={{ ...founder.photo, alt: `${founder.name}, ${founder.role}` }} sizes="200px" className="object-cover" />
          </div>
        )}
        <div className={`flex min-w-0 flex-col gap-3 ${founder.photo ? "" : "col-span-full"}`}>
          <ClampedText lines={5} className="text-base leading-[1.65]">
            <div className="flex flex-col gap-3">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph.trim()}</p>
              ))}
            </div>
          </ClampedText>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-3 border-0 border-t border-solid border-line pt-3">
            <div>
              <p className="text-[15px] leading-[1.3] font-bold">{founder.name}</p>
              {founder.role && <p className="text-[13px] leading-[1.3] font-medium text-rust">{founder.role}</p>}
            </div>
            <ArrowLink href={hasTeam ? `#${TEAM_ID}` : routesOf(language).about}>{words.meetTeam}</ArrowLink>
          </div>
        </div>
      </div>
      {goals.length > 0 && (
        <ul className="m-0 grid list-none grid-cols-3 gap-3 p-0 max-[799px]:grid-cols-1">
          {goals.map((goal) => (
            <li key={goal} className="rounded-[10px] bg-paper p-4">
              <h3 className="text-base! leading-[1.3]! font-bold!">{goal}</h3>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
