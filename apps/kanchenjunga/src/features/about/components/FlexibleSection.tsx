import type { AboutFlexible } from "@ttn/site-data/aboutRows";

import { ClampedText } from "@/components/shared/ClampedText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";

/** "We're flexible": the photo beside the text and its red quote, then the stages of a trek as numbered steps, and where flexibility stops. */
export const FlexibleSection = async ({ flexible }: { flexible: AboutFlexible }) => {
  if (!flexible.heading) return null;
  const { photo, limits } = flexible;
  const { flexible: words } = await localWords(ABOUT_WORDS);

  return (
    <section id={ABOUT_SECTIONS.flexible} aria-labelledby="flexible-h" className="wrap py-11 md:py-16">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        {photo && (
          <figure className="min-w-0 lg:flex-[0_1_520px]">
            <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-rhodo-tint max-lg:aspect-[16/10]">
              <SiteImage image={photo} sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            </div>
            {flexible.photoCaption && <figcaption className="mt-2.5 text-sm leading-5 text-muted">{flexible.photoCaption}</figcaption>}
          </figure>
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          <SectionHeading id="flexible-h" eyebrow={flexible.eyebrow || flexible.card.title} title={flexible.heading} />
          {flexible.paragraphs.length > 0 && (
            <ClampedText lines={8} className="mt-6 text-lg leading-[1.75] text-text">
              <div className="flex flex-col gap-4">
                {flexible.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </ClampedText>
          )}
          {flexible.quote && (
            <blockquote className="mt-6 rounded-lg bg-rhodo px-6 py-5.5 text-white">
              <p className="text-2xl leading-[1.35] font-bold">“{flexible.quote}”</p>
              {flexible.quoteNote && <p className="mt-1.5 text-[15px] leading-5.5 text-on-rhodo-muted">{flexible.quoteNote}</p>}
            </blockquote>
          )}
        </div>
      </div>
      {flexible.stages.length > 0 && (
        <>
          {flexible.stagesHeading && <h3 className="mt-16 text-[26px]! leading-8! md:mt-18">{flexible.stagesHeading}</h3>}
          <ol className={`grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 ${flexible.stagesHeading ? "mt-8.5" : "mt-16"}`}>
            {flexible.stages.map((stage, index) => (
              <li key={stage.title} className="relative rounded-lg border border-solid border-line bg-white px-5.5 pt-6.5 pb-5.5">
                <span className="absolute -top-4 left-5.5 rounded-full bg-charcoal px-3 py-1.5 text-[13px] leading-4 font-bold text-white">{words.step(index + 1)}</span>
                <p className="mt-1.5 text-[19px] leading-6.5 font-bold text-charcoal">{stage.title}</p>
                {stage.text && <p className="mt-2 text-[15px] leading-[1.6] text-muted">{stage.text}</p>}
              </li>
            ))}
          </ol>
        </>
      )}
      {(limits.lead || limits.text) && (
        <div className="mt-6 flex gap-4 rounded-lg border-[1.5px] border-solid border-charcoal px-6 py-5.5">
          <TrailIcon name="shield" size={26} className="flex-none text-charcoal" />
          <p className="text-[17px] leading-[1.65] text-text">
            {limits.lead && <strong className="font-bold text-charcoal">{limits.lead}</strong>} {limits.text}
          </p>
        </div>
      )}
    </section>
  );
};
