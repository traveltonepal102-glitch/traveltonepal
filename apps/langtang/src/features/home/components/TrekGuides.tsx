import { getWhatsAppUrl } from "@ttn/config/contact";
import Image from "next/image";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { whatsAppButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";

import type { HomeCompany, HomeTrek, HomeTrekGuide } from "../types";

/** A guide of this trek: their photo (the red panda without one), name, role, home and languages. */
const GuideRow = ({ guide }: { guide: HomeTrekGuide }) => (
  <li className="flex items-center gap-3.5 rounded-md bg-snow p-3.5">
    <span className="relative size-14 flex-none overflow-hidden rounded-full bg-sand">
      {guide.photo ? <SiteImage image={guide.photo} sizes="56px" className="object-cover" /> : <Image src="/brand/red-panda.png" alt="" fill sizes="56px" className="object-contain p-2" />}
    </span>
    <span className="flex min-w-0 flex-col leading-5.5">
      <strong className="font-display text-lg">{guide.name}</strong>
      <span className="text-sm font-bold text-mahogany">{guide.role}</span>
      <span className="text-sm text-muted">{[guide.home, guide.experience, guide.languages.join(", ")].filter(Boolean).join(" · ")}</span>
    </span>
  </li>
);

type TrekGuidesProps = { trekName: string; guides: HomeTrek["guides"]; founder: HomeCompany["founder"] };

/**
 * "Local hands, safe trails" (design: Home, the fur band): the founder's photo in the panda-drop frame, the trek
 * editor's guides heading and words, a WhatsApp button to the founder, then the trek's guides.
 */
export const TrekGuides = ({ trekName, guides, founder }: TrekGuidesProps) => {
  const photo = founder?.photo ?? guides.team.find((guide) => guide.photo)?.photo;
  const firstName = founder?.name.split(" ")[0];

  return (
    <section aria-labelledby="guides-h" id="guides" className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center gap-12">
        {photo && (
          <div className="relative aspect-square w-[min(320px,100%)] flex-none overflow-hidden rounded-[50%_50%_50%_8px] border-3 border-solid border-ink bg-paper">
            <SiteImage image={{ ...photo, alt: founder ? founder.name : photo.alt }} sizes="320px" className="object-cover" />
          </div>
        )}
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-4.5">
          <SectionHeading id="guides-h" eyebrow="Local hands, safe trails" title={guides.heading}>
            {guides.intro && <p className="text-lead text-ink">{guides.intro}</p>}
          </SectionHeading>
          {founder && <p className="text-[15px] text-muted">{[founder.name, founder.role].filter(Boolean).join(", ")}</p>}
          <div className="actions">
            <a href={getWhatsAppUrl(`Hello${firstName ? ` ${firstName}` : ""}! I have a question about the ${trekName}.`)} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
              <WhatsAppLogo />
              {firstName ? `WhatsApp ${firstName}` : "Ask on WhatsApp"}
            </a>
          </div>
        </div>
      </div>
      {guides.team.length > 0 && (
        <ul aria-label={`Guides of the ${trekName}`} className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-3 p-0">
          {guides.team.map((guide) => (
            <GuideRow key={guide.id} guide={guide} />
          ))}
        </ul>
      )}
    </section>
  );
};
