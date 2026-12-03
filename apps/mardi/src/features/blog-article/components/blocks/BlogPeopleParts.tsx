import type { GuidePerson } from "@ttn/site-data/guideBlocks";

import { localWords } from "@/lib/i18n/localWords";

import { PersonAvatar } from "../PersonAvatar";
import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

const QUOTE = "italic";

/** A guide's tip: a white card with their photo (or initial) and the tip in their words. */
export const GuideTip = async ({ guide, text }: { guide: GuidePerson; text: string }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <aside aria-label={words.tipFrom(guide.name)} className="flex gap-3.5 rounded-[10px] border border-solid border-rule px-5 py-4.5">
      <PersonAvatar name={guide.name} photo={guide.photo} tone="forest" />
      <div className="flex flex-col gap-1">
        <p className="eyebrow text-forest">{words.guidesTip(guide.name)}</p>
        <p className={QUOTE}>{text}</p>
      </div>
    </aside>
  );
};

/** A guide's own words, with who said them. */
export const GuideQuote = ({ guide, text }: { guide: GuidePerson; text: string }) => (
  <figure className="flex flex-col gap-3 rounded-[10px] border-0 border-l-4 border-solid border-forest bg-tint px-5 py-4.5">
    <blockquote className={QUOTE}>“{text}”</blockquote>
    <figcaption className="flex items-center gap-3">
      <PersonAvatar name={guide.name} photo={guide.photo} tone="forest" />
      <span className="flex min-w-0 flex-col leading-[1.3]">
        <span className="font-bold text-night">{guide.name}</span>
        {guide.role && <span className="text-small text-muted">{guide.role}</span>}
      </span>
    </figcaption>
  </figure>
);

/** The guides behind the blog, each in a white card. */
export const MeetGuides = async ({ heading, guides }: { heading: string; guides: readonly GuidePerson[] }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={heading || words.meetGuides} className="flex flex-col gap-4">
      {heading && <h3 className="pt-2 text-xl">{heading}</h3>}
      <ul className="grid gap-4 sm:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.name} className="card flex flex-col gap-3 p-5">
            <div className="flex items-center gap-3">
              <PersonAvatar name={guide.name} photo={guide.photo} size="large" tone="forest" />
              <span className="flex min-w-0 flex-col leading-[1.3]">
                <span className="font-bold text-night">{guide.name}</span>
                {guide.role && <span className="text-small font-bold text-sun-ink">{guide.role}</span>}
              </span>
            </div>
            {guide.quote && <p className="text-base leading-6.5 italic">“{guide.quote}”</p>}
          </li>
        ))}
      </ul>
    </section>
  );
};
