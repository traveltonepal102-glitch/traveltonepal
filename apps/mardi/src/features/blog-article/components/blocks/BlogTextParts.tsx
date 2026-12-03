import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { buttonClass } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

const CALLOUT = {
  /** Design: the warm box with an ochre bar ("Porter weight: …"); its name only for screen readers. */
  note: { box: "border-sun bg-sun-tint/50", isLabelShown: false },
  /** A warning says so in words too, so it isn't told apart by its colour alone. */
  warning: { box: "border-sun-deep bg-sun-tint", isLabelShown: true },
} as const;

/** A note or a warning beside an ochre bar, named in the page's language. */
export const BlogCallout = async ({ tone, body }: { tone: "note" | "warning"; body: RichTextDoc }) => {
  const { box, isLabelShown } = CALLOUT[tone];
  const label = (await localWords(BLOG_BLOCK_WORDS)).callout[tone];
  return (
    <aside aria-label={label} className={`flex flex-col gap-1.5 rounded-[10px] border-0 border-l-4 border-solid px-5 py-4 ${box}`}>
      {isLabelShown && <p className="eyebrow text-sun-ink">{label}</p>}
      <RichText doc={body} className="flex flex-col gap-3" />
    </aside>
  );
};

/** A checklist (design: a bordered card, two columns wide), each item beside a square box to tick off in the head. */
export const BlogChecklist = async ({ heading, items }: { heading: string; items: readonly string[] }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={heading || words.checklist} className="flex flex-col gap-4">
      {heading && <h3 className="pt-2 text-xl">{heading}</h3>}
      <ul className="card grid px-5 py-1.5 text-base leading-normal sm:grid-cols-2 sm:gap-x-6">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 border-0 border-b border-solid border-rule-soft py-2.5 last:border-b-0 sm:nth-last-2:odd:border-b-0">
            <span aria-hidden="true" className="mt-0.75 size-4.5 flex-none rounded-[4px] border-2 border-solid border-forest" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};

/** "Ask us" in the middle of a blog, on tint: the heading and button typed in the editor, on WhatsApp (by email when Site settings has no number). */
export const BlogCta = async ({ heading, buttonText, message }: { heading: string; buttonText: string; message: string }) => {
  const { phoneDisplay, email } = await getSiteSettings();
  if (!phoneDisplay && !email) return null;

  return (
    <aside aria-label={heading} className="card flex flex-wrap items-center justify-between gap-4 border-tint-line bg-tint px-5.5 py-5">
      <p className="max-w-[28ch] text-xl leading-[1.35] font-bold text-night">{heading}</p>
      {phoneDisplay ? (
        <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" className={`${buttonClass("whatsapp")} max-sm:w-full`}>
          <WhatsAppLogo />
          {buttonText}
        </a>
      ) : (
        <a href={getEmailUrl({ subject: heading, body: message })} rel="nofollow" className={`${buttonClass("primary")} max-sm:w-full`}>
          {buttonText}
        </a>
      )}
    </aside>
  );
};

/** A line pulled out of the text, on white beside an ochre bar (design: the About page's quote). */
export const BlogQuote = ({ text }: { text: string }) => (
  <blockquote className="rounded-r-[10px] border-0 border-l-4 border-solid border-sun bg-snow px-5 py-4">
    <p className="font-display text-[22px] leading-[1.35] font-semibold text-night [font-variation-settings:'SOFT'_100]">“{text}”</p>
  </blockquote>
);
