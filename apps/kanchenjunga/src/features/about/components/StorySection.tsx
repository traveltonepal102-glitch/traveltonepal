import { ClampedText } from "@/components/shared/ClampedText";
import { RichText } from "@/components/shared/RichText";
import { SiteImage } from "@/components/ui/SiteImage";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { AboutContent, Founder } from "../types";

type StorySectionProps = { story: AboutContent["story"]; founder?: Founder };

/** The founder's photo that stays in view beside the story, what the company set out to do, and the founder's quote. */
export const StorySection = async ({ story, founder }: StorySectionProps) => {
  const { story: words } = await localWords(ABOUT_WORDS);
  return (
    <section id={ABOUT_SECTIONS.story} aria-labelledby="story-h" className="wrap flex flex-col gap-10 py-11 md:py-16 lg:flex-row lg:items-start lg:gap-16">
      {(story.photo || founder) && (
        <figure className="min-w-0 lg:sticky lg:top-6 lg:flex-[0_1_460px]">
          {story.photo && (
            <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-rhodo-tint">
              <SiteImage image={story.photo} sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
            </div>
          )}
          {founder && (
            <figcaption className="mt-4">
              <p className="text-xl leading-6.5 font-bold text-charcoal">{founder.name}</p>
              {(founder.role || story.origin) && <p className="mt-1 text-[15px] leading-5.5 text-muted">{[founder.role, story.origin].filter(Boolean).join(" · ")}</p>}
            </figcaption>
          )}
        </figure>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="eyebrow eyebrow-peak">{words.eyebrow}</p>
        <h2 id="story-h" className="mt-3.5">
          {story.heading || words.heading}
        </h2>
        <ClampedText lines={10} className="mt-6 text-lg leading-[1.75] text-text">
          <RichText doc={story.body} className="flex flex-col gap-4" />
        </ClampedText>
        {story.goals.length > 0 && (
          <ul className="mt-7.5 grid gap-3.5 md:grid-cols-3">
            {story.goals.map((goal, index) => (
              <li key={goal.title} className="rounded-lg bg-snow p-5.5">
                <p className="text-sm leading-5 font-bold text-rhodo">{words.goal(index + 1)}</p>
                <h3 className="mt-2 text-lg! leading-6!">{goal.title}</h3>
                {goal.text && <p className="mt-2 text-[15px] leading-[1.6] text-muted">{goal.text}</p>}
              </li>
            ))}
          </ul>
        )}
        {story.quote && (
          <blockquote className="mt-7.5">
            <p className="text-[30px] leading-[1.3] font-bold text-rhodo">“{story.quote}”</p>
          </blockquote>
        )}
      </div>
    </section>
  );
};
