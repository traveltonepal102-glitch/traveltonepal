import type { SiteImageSource } from "@ttn/site-data/images";

import { RichText } from "@/components/shared/RichText";
import { SiteImage } from "@/components/ui/SiteImage";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { AboutContent, Founder } from "../types";

type StorySectionProps = { story: AboutContent["story"]; founder?: Founder; photo?: SiteImageSource };

/** The design's photo edge: a slanted top, like a roof line. */
const ROOF_CLIP = "[clip-path:polygon(0_12%,36%_0,100%_14%,100%_100%,0_100%)]";

/**
 * "Our story" (design: About, story): the photo with the slanted top beside the founder's story from Pages › About,
 * with the founder's name under the photo, then what the company set out to do (the About goals). Each part is left out
 * while empty.
 */
export const StorySection = async ({ story, founder, photo }: StorySectionProps) => {
  const { story: words } = await localWords(ABOUT_WORDS);
  return (
    <section id={ABOUT_SECTIONS.story} aria-labelledby="story-h" className="wrap flex flex-col gap-12 py-16">
      <div className="grid items-center gap-14 min-[800px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        {photo && (
          <figure className="m-0 flex flex-col gap-3">
            <div className={`relative aspect-4/3 overflow-hidden bg-sand ${ROOF_CLIP}`}>
              <SiteImage image={photo} sizes="(min-width: 800px) 640px, 100vw" className="object-cover object-[50%_40%]" />
            </div>
            {founder && (
              <figcaption className="flex flex-col">
                <span className="font-display text-xl font-semibold text-ink">{founder.name}</span>
                {(founder.role || story.origin) && <span className="text-sm text-muted">{[founder.role, story.origin].filter(Boolean).join(" · ")}</span>}
              </figcaption>
            )}
          </figure>
        )}
        <div className="flex flex-col gap-4">
          <p className="eyebrow">{words.eyebrow}</p>
          <h2 id="story-h">{story.heading || words.heading}</h2>
          <RichText doc={story.body} className="flex flex-col gap-4" />
        </div>
      </div>
      {story.goals.length > 0 && (
        <div className="flex flex-col gap-4">
          <h3 className="eyebrow">{words.goals}</h3>
          <ul className="m-0 grid list-none gap-4 p-0 min-[800px]:grid-cols-3">
            {story.goals.map((goal) => (
              <li key={goal.title} className="card flex flex-col gap-2">
                <h4>{goal.title}</h4>
                {goal.text && <p className="text-base text-muted">{goal.text}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};
