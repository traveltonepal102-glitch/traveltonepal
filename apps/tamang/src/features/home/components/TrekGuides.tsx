import { ArrowLink } from "@/components/shared/ArrowLink";
import { SiteImage } from "@/components/ui/SiteImage";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeTrek, HomeTrekGuide } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";
import { CARD_LABEL } from "./tripStyles";

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2);

/**
 * A guide of this trek (the trek editor's "Guides on this trek"): a round photo (else their initials) beside their name,
 * role, home and experience and the languages they speak, then their own words.
 */
const GuideCard = ({ guide }: { guide: HomeTrekGuide }) => {
  const details = [guide.home, guide.experience].filter(Boolean).join(" · ");
  return (
    <li className="flex flex-col gap-3 rounded-md border border-solid border-line bg-snow p-4.5">
      <div className="flex items-center gap-3.5">
        <span className="relative flex size-16 flex-none items-center justify-center overflow-hidden rounded-full bg-sand font-display text-xl font-semibold text-mahogany">
          {guide.photo ? <SiteImage image={guide.photo} sizes="64px" className="object-cover" /> : initialsOf(guide.name)}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="font-display text-lg leading-[1.3] font-semibold">{guide.name}</p>
          {guide.role && <p className={CARD_LABEL}>{guide.role}</p>}
          {details && <p className="text-[13px] text-muted">{details}</p>}
        </div>
      </div>
      {guide.languages.length > 0 && <p className="text-sm text-muted">{guide.languages.join(" · ")}</p>}
      {guide.quote && <p className="border-0 border-t border-solid border-line-soft pt-3 text-[15px] text-ink">“{guide.quote}”</p>}
    </li>
  );
};

/**
 * "Meet your trek guide" (in the design's language): what every trek comes with as three numbered columns on a rule (as
 * the About page's values), a line to ask for a female guide or another language, then the trek's guides as cards.
 */
export const TrekGuides = async ({ guides }: { guides: HomeTrek["guides"] }) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].guides;
  return (
    <section aria-labelledby="guides-h" id={SECTION_IDS.guides} className="card flex flex-col gap-6">
      <TripHeading id="guides-h" eyebrow={words.eyebrow} title={guides.heading}>
        {guides.intro && <p className="mt-2.5 text-muted">{guides.intro}</p>}
      </TripHeading>
      <ol className="m-0 grid list-none grid-cols-3 border-0 border-t border-solid border-ink p-0 max-[699px]:grid-cols-1">
        {words.support.map((item, index) => (
          <li key={item.title} className="flex flex-col gap-1.5 pt-4.5 pr-6 pb-2 max-[699px]:border-0 max-[699px]:border-b max-[699px]:border-solid max-[699px]:border-line-soft max-[699px]:pb-4">
            <span aria-hidden="true" className="font-display text-[28px] leading-none font-light text-rust">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="font-display text-lg leading-[1.3] font-semibold">{item.title}</p>
            <p className="text-[15px] text-muted">{item.text}</p>
          </li>
        ))}
      </ol>
      <ArrowLink href={routesOf(language).contact} className="self-start">
        {words.ask}
      </ArrowLink>
      {guides.team.length > 0 && (
        <div className="flex flex-col gap-3.5">
          <h3 className="text-[19px]!">{words.meet}</h3>
          <ul className="m-0 grid list-none grid-cols-2 gap-3.5 p-0 max-[599px]:grid-cols-1">
            {guides.team.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};
