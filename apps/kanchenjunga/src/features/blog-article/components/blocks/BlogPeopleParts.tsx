import type { GuidePerson } from "@ttn/site-data/guideBlocks";

import { PersonAvatar } from "@/components/shared/PersonAvatar";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

const Who = ({ person, isOnDark = false }: { person: GuidePerson; isOnDark?: boolean }) => (
  <span className="flex min-w-0 flex-col text-base leading-5.5">
    <strong className={`font-bold ${isOnDark ? "text-white" : "text-charcoal"}`}>{person.name}</strong>
    {person.role && <span className={`text-sm leading-5 ${isOnDark ? "text-white/80" : "text-muted"}`}>{person.role}</span>}
  </span>
);

/** A big closing quote mark in the corner, for the eye only. */
const QuoteMark = () => (
  <span aria-hidden="true" className="absolute top-2 right-6 font-display text-[88px] leading-none font-bold text-white/25">
    ”
  </span>
);

/** A guide's tip on charcoal (design: "Guide's tip"), with who it comes from. */
export const GuideTip = async ({ guide, text }: { guide: GuidePerson; text: string }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <figure aria-label={words.tipFrom(guide.name)} className="relative rounded-lg bg-charcoal p-6 text-white md:p-7.5">
      <QuoteMark />
      <p className="text-[13px] leading-4.5 font-semibold tracking-[0.2em] uppercase">{words.guideTip}</p>
      <blockquote className="mt-3.5 text-xl leading-[1.55] font-normal md:text-[21px]">{text}</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <PersonAvatar name={guide.name} photo={guide.photo} size={48} tone="rhodo" />
        <Who person={guide} isOnDark />
      </figcaption>
    </figure>
  );
};

/** A guide's own words. */
export const GuideQuote = ({ guide, text }: { guide: GuidePerson; text: string }) => (
  <figure className="flex flex-col gap-4 rounded-lg border border-solid border-line p-6">
    <blockquote className="border-0 border-l-4 border-solid border-rhodo pl-5 text-[22px] leading-[1.45] font-bold text-charcoal">“{text}”</blockquote>
    <figcaption className="flex items-center gap-3">
      <PersonAvatar name={guide.name} photo={guide.photo} size={48} />
      <Who person={guide} />
    </figcaption>
  </figure>
);

/** The guides behind the blog (design: "The guides who checked this article"). */
export const MeetGuides = async ({ heading, guides }: { heading: string; guides: readonly GuidePerson[] }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={heading || words.meetGuides} className="flex flex-col gap-3.5">
      {heading && <h3>{heading}</h3>}
      <ul className="grid gap-3.5 sm:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.name} className="flex flex-col gap-3.5 rounded-lg border border-solid border-line p-6">
            <div className="flex items-center gap-3.5">
              <PersonAvatar name={guide.name} photo={guide.photo} size={64} />
              <span className="flex min-w-0 flex-col">
                <strong className="text-lg leading-6 font-bold text-charcoal">{guide.name}</strong>
                {guide.role && <span className="text-sm leading-5 font-semibold text-rhodo">{guide.role}</span>}
              </span>
            </div>
            {guide.quote && <p className="text-base leading-[1.6] text-text italic">“{guide.quote}”</p>}
          </li>
        ))}
      </ul>
    </section>
  );
};
