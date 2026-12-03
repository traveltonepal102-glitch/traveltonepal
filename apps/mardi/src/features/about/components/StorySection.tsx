import { RichText } from "@/components/shared/RichText";
import { SiteImage } from "@/components/ui/SiteImage";

import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { AboutContent, Founder } from "../types";

type StorySectionProps = { story: AboutContent["story"]; founder?: Founder };

/** "Our story" on the paper band (design: V2About): the founder's photo and name beside the story, the three goals and the quote. */
export const StorySection = async ({ story, founder }: StorySectionProps) => {
  const words = (await localWords(ABOUT_WORDS)).story;
  const { photo, goals, quote } = story;
  const hasFigure = Boolean(photo || founder);

  return (
    <section id={ABOUT_SECTIONS.story} aria-labelledby="story-h" className="border-0 border-y border-solid border-rule bg-paper py-12">
      <div className={`wrap grid items-start gap-12 ${hasFigure ? "lg:grid-cols-[360px_minmax(0,1fr)]" : ""}`}>
        {hasFigure && (
          <figure className="max-lg:max-w-90">
            {photo && (
              <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-tint-line">
                <SiteImage image={photo} sizes="(min-width: 1024px) 360px, 100vw" className="object-cover object-[62%_40%]" />
              </div>
            )}
            {founder && (
              <figcaption className="mt-2.5">
                <span className="block font-bold text-night">
                  {founder.name}
                  {founder.role && `, ${founder.role}`}
                </span>
                {story.origin && <span className="text-small text-muted">{story.origin}</span>}
              </figcaption>
            )}
          </figure>
        )}
        <div className="min-w-0">
          <h2 id="story-h" className="section-heading">
            {story.heading || words.heading}
          </h2>
          <RichText doc={story.body} className="mt-3 flex flex-col gap-4 leading-[1.75]" />
          {goals.length > 0 && (
            <>
              <h3 className="mt-6">{words.goals}</h3>
              <ol className="mt-3 flex flex-col gap-2.5">
                {goals.map((goal, index) => (
                  <li key={goal.title || goal.text} className="card flex gap-3 px-4 py-3.5">
                    <span aria-hidden="true" className="font-bold text-sun-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p>
                      {goal.title && <strong className="font-bold text-night">{goal.title}.</strong>} {goal.text && <span className="text-muted">{goal.text}</span>}
                    </p>
                  </li>
                ))}
              </ol>
            </>
          )}
          {quote && (
            <blockquote className="mt-5 rounded-r-[10px] border-0 border-l-4 border-solid border-sun bg-snow px-5 py-4">
              <p className="font-display text-[22px] leading-[1.35] font-semibold text-night [font-variation-settings:'SOFT'_100]">“{quote}”</p>
            </blockquote>
          )}
        </div>
      </div>
    </section>
  );
};
