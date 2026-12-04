import type { GuidePerson } from "@ttn/site-data/guideBlocks";
import Image from "next/image";

import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

const Portrait = ({ person, size }: { person: GuidePerson; size: "small" | "large" }) => (
  <span className={`relative flex flex-none items-center justify-center overflow-hidden rounded-full bg-sand text-muted ${size === "small" ? "size-13" : "size-18"}`}>
    {person.photo ? <SiteImage image={person.photo} sizes={size === "small" ? "52px" : "72px"} className="object-cover" /> : <TrailIcon name="users" size={size === "small" ? 22 : 28} />}
  </span>
);

const Who = ({ person }: { person: GuidePerson }) => (
  <span className="flex min-w-0 flex-col">
    <span className="font-semibold text-ink">{person.name}</span>
    {person.role && <span className="text-sm leading-5 text-muted">{person.role}</span>}
  </span>
);

/** A guide's tip in the design's "From our guides" box (clay edge, the stone roof), with who it comes from. */
export const GuideTip = async ({ guide, text }: { guide: GuidePerson; text: string }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <aside aria-label={words.tipFrom(guide.name)} className="flex items-start gap-4 rounded-md border-[1.5px] border-solid border-rust bg-snow px-5.5 py-5">
      <Image src="/brand/roof-mark.png" alt="" width={400} height={131} sizes="48px" className="mt-1 h-auto w-12 flex-none" />
      <div className="flex min-w-0 flex-col gap-1">
        <p className="font-display text-[19px] leading-[1.3] font-semibold text-ink">{words.fromOurGuides}</p>
        <p className="text-ink">{text}</p>
        <div className="mt-2 flex items-center gap-3">
          <Portrait person={guide} size="small" />
          <Who person={guide} />
        </div>
      </div>
    </aside>
  );
};

/** A guide's own words. */
export const GuideQuote = ({ guide, text }: { guide: GuidePerson; text: string }) => (
  <figure className="flex flex-col gap-3 rounded-md border border-solid border-line bg-snow px-5.5 py-5">
    <blockquote className="font-display text-[22px] leading-[1.4] font-semibold text-mahogany">“{text}”</blockquote>
    <figcaption className="flex items-center gap-3">
      <Portrait person={guide} size="small" />
      <Who person={guide} />
    </figcaption>
  </figure>
);

/** The guides behind the blog. */
export const MeetGuides = async ({ heading, guides }: { heading: string; guides: readonly GuidePerson[] }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={heading || words.meetGuides} className="flex flex-col gap-3">
      {heading && <h3>{heading}</h3>}
      <ul className="grid gap-3 sm:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.name} className="flex flex-col gap-3 rounded-md border border-solid border-line bg-snow p-4.5">
            <div className="flex items-center gap-3">
              <Portrait person={guide} size="large" />
              <Who person={guide} />
            </div>
            {guide.quote && <p className="text-[15px] leading-5.75">“{guide.quote}”</p>}
          </li>
        ))}
      </ul>
    </section>
  );
};
