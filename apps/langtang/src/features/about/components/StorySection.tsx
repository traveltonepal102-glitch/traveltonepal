import { RichText } from "@/components/shared/RichText";
import { SiteImage } from "@/components/ui/SiteImage";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";

import { ABOUT_SECTIONS } from "../sections";
import type { AboutContent, Founder } from "../types";

type StorySectionProps = { story: AboutContent["story"]; founder?: Founder };

/**
 * "Our story" (design: About, story): the founder's photo beside the story in their own words, with their name under the
 * photo, then what the company set out to do (Pages › About's goals), each left out while empty.
 */
export const StorySection = async ({ story, founder }: StorySectionProps) => {
  const { story: words } = await localWords(ABOUT_WORDS);
  return (
    <section id={ABOUT_SECTIONS.story} aria-labelledby="story-h" className="py-[clamp(56px,8vw,96px)]">
      <div className="wrap flex flex-col gap-12">
        <div className="flex flex-wrap items-center gap-12">
          {story.photo && (
            <figure className="m-0 flex flex-[0_1_380px] flex-col gap-3">
              <div className="relative aspect-4/5 overflow-hidden rounded-lg bg-sand">
                <SiteImage image={story.photo} sizes="(min-width: 768px) 380px, 100vw" className="object-cover object-[50%_40%]" />
              </div>
              {founder && (
                <figcaption className="flex flex-col">
                  <span className="font-display text-xl font-bold text-ink">{founder.name}</span>
                  {(founder.role || story.origin) && <span className="text-sm text-muted">{[founder.role, story.origin].filter(Boolean).join(" · ")}</span>}
                </figcaption>
              )}
            </figure>
          )}
          <div className="flex flex-[1_1_460px] flex-col gap-4.5">
            <p className="eyebrow">{words.eyebrow}</p>
            <h2 id="story-h">{story.heading || words.heading}</h2>
            <RichText doc={story.body} className="flex flex-col gap-4 text-lead leading-(--text-lead--line-height) [&_p+p]:text-base [&_p+p]:text-muted" />
          </div>
        </div>
        {story.goals.length > 0 && (
          <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
            {story.goals.map((goal) => (
              <li key={goal.title} className="flex flex-col gap-1.5 rounded-lg border border-solid border-line bg-snow p-6">
                <h3>{goal.title}</h3>
                {goal.text && <p className="text-[15px] text-muted">{goal.text}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
