import type { AboutOpenMind } from "@ttn/site-data/aboutRows";

import { ClampedText } from "@/components/shared/ClampedText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import { ABOUT_SECTIONS } from "../sections";

/** "An open mind" on snow: the text and the quote, beside how we invite you in and the villages on the way (each with its photo, where the design has a pin). */
export const OpenMindSection = ({ openMind }: { openMind: AboutOpenMind }) => {
  if (!openMind.heading) return null;
  const paragraphs = [...openMind.paragraphs, ...openMind.more];
  const hasAside = openMind.invites.length > 0 || openMind.places.length > 0;

  return (
    <section id={ABOUT_SECTIONS.openMind} aria-labelledby="open-mind-h" className="bg-snow py-11 md:py-16">
      <div className="wrap flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex min-w-0 flex-1 flex-col">
          <SectionHeading id="open-mind-h" eyebrow={openMind.eyebrow || openMind.card.title} title={openMind.heading} />
          {paragraphs.length > 0 && (
            <ClampedText lines={13} className="mt-6 text-lg leading-[1.75] text-text">
              <div className="flex flex-col gap-4">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </ClampedText>
          )}
          {openMind.quote && (
            <p className="mt-5.5 text-[26px] leading-[1.35] font-bold text-charcoal">
              “{openMind.quote}” {openMind.quoteNote && <span className="text-[17px] font-normal text-muted">{openMind.quoteNote}</span>}
            </p>
          )}
        </div>
        {hasAside && (
          <div className="min-w-0 lg:flex-[0_1_520px]">
            {openMind.inviteHeading && <h3 className="mb-3.5 text-xl! leading-7!">{openMind.inviteHeading}</h3>}
            {openMind.invites.length > 0 && (
              <ul>
                {openMind.invites.map((invite) => (
                  <li key={invite.title} className="flex gap-3 py-3">
                    <TrailIcon name="check" size={22} className="mt-0.5 text-rhodo" />
                    <p className="text-[17px] leading-[1.6]">
                      <strong className="font-bold text-charcoal">{invite.title}</strong> {invite.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            {openMind.inviteNote && <p className="mt-2.5 text-[15px] leading-5.5 text-muted">{openMind.inviteNote}</p>}
            {openMind.places.length > 0 && (
              <ul className="mt-6 flex flex-col gap-3">
                {openMind.places.map((place) => (
                  <li key={place.title} className="flex gap-3.5 rounded-lg border border-solid border-line bg-white p-5.5">
                    <span className="relative size-16 flex-none overflow-hidden rounded-brand bg-rhodo-tint">
                      <SiteImage image={place.photo} sizes="64px" className="object-cover" />
                    </span>
                    <div>
                      <p className="text-lg leading-6 font-bold text-charcoal">{place.title}</p>
                      {place.text && <p className="mt-1.5 text-[15px] leading-[1.6] text-muted">{place.text}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
