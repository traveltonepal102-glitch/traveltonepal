import type { SiteImageSource } from "@ttn/site-data/images";

import { ArrowLink } from "@/components/shared/ArrowLink";
import { SiteImage } from "@/components/ui/SiteImage";
import { ROUTES } from "@/lib/routes";

import type { HomeTrek, HomeTrekGuide } from "../types";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

/** What every trek comes with (design: the three tiles of "Who walks with you"). */
const SUPPORT = [
  { title: "Licensed guide", text: "Ministry of Tourism licence, English-speaking, from the region" },
  { title: "Optional porter", text: "One porter for two trekkers, 15 kg each" },
  { title: "24/7 support", text: "Our Kathmandu office on WhatsApp, Viber and phone every day" },
] as const;

/** A guide of this trek (design: a crew card): their photo (else their initials), name, role, home and experience, and their words. */
const CrewCard = ({ guide }: { guide: HomeTrekGuide }) => (
  <li className="overflow-hidden rounded-[10px] border border-solid border-line bg-snow">
    <div className="relative flex aspect-square items-center justify-center bg-mist font-display text-[28px] font-bold text-glacier-deep">
      {guide.photo ? <SiteImage image={guide.photo} sizes="(min-width: 800px) 260px, 100vw" className="object-cover" /> : guide.name.split(" ").map((part) => part.charAt(0)).join("")}
    </div>
    <div className="flex flex-col gap-1 px-3.5 pt-3 pb-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[15px] leading-[1.3] font-bold">{guide.name}</p>
        <span className="pill bg-fur px-2.5! py-1.25! text-[11px]! text-mahogany">{guide.role}</span>
      </div>
      <p className="text-xs text-muted">{[guide.home, guide.experience].filter(Boolean).join(" · ")}</p>
      {guide.quote && <p className="mt-1 text-[13px] text-muted">“{guide.quote}”</p>}
    </div>
  </li>
);

type TrekGuidesProps = { guides: HomeTrek["guides"]; photo?: SiteImageSource };

/**
 * "Who walks with you" (design: Home, our guides and porters): what every trek comes with beside a photo from the trail,
 * then the trek's guides as cards (the trek editor's "Guides on this trek").
 */
export const TrekGuides = ({ guides, photo }: TrekGuidesProps) => (
  <section aria-labelledby="guides-h" id={SECTION_IDS.guides} className="card flex flex-col gap-4">
    <TripHeading id="guides-h" eyebrow="Our guides and porters" title={guides.heading}>
      {guides.intro && <p className="mt-2.5 text-[15px] leading-[1.6] text-muted">{guides.intro}</p>}
    </TripHeading>
    <div className={`grid items-start gap-6 ${photo ? "grid-cols-[minmax(0,1fr)_260px] max-[799px]:grid-cols-1" : ""}`}>
      <div className="flex flex-col gap-3">
        <ul className="m-0 grid list-none grid-cols-3 gap-3 p-0 max-[799px]:grid-cols-1">
          {SUPPORT.map((item) => (
            <li key={item.title} className="rounded-[10px] bg-paper p-3.5">
              <p className="text-[15px] leading-[1.3] font-bold">{item.title}</p>
              <p className="mt-1 text-[13px] text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
        <ArrowLink href={ROUTES.contact} className="self-start">
          Female guide or another language? Ask us
        </ArrowLink>
      </div>
      {photo && (
        <div className="relative aspect-4/5 overflow-hidden rounded-[10px] bg-sand max-[799px]:aspect-video">
          <SiteImage image={photo} sizes="(min-width: 800px) 260px, 100vw" className="object-cover" />
        </div>
      )}
    </div>
    {guides.team.length > 0 && (
      <>
        <h3 className="mt-2 text-lg! font-bold!">Meet the guides and porters</h3>
        <ul className="m-0 grid list-none grid-cols-3 gap-3.5 p-0 max-[799px]:grid-cols-2 max-[479px]:grid-cols-1">
          {guides.team.map((guide) => (
            <CrewCard key={guide.id} guide={guide} />
          ))}
        </ul>
      </>
    )}
  </section>
);
