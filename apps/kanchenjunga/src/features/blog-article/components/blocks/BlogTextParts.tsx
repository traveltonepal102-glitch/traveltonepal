import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { outlineOnDarkButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

/** Design: an outlined box with an icon; a warning in red on its tint. */
const CALLOUT = {
  note: { box: "border-charcoal", icon: "doc", iconColor: "text-charcoal" },
  warning: { box: "border-rhodo bg-rhodo-tint", icon: "shield", iconColor: "text-rhodo" },
} as const;

/** A white button on the red card: WhatsApp in the brand's red, as the design's "Ask on WhatsApp". */
const ON_RED = "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-brand px-6 font-semibold no-underline focus-visible:outline-white";

/** A note or a warning, with its label for those who can't see the colour. */
export const BlogCallout = async ({ tone, body }: { tone: "note" | "warning"; body: RichTextDoc }) => {
  const { box, icon, iconColor } = CALLOUT[tone];
  const label = (await localWords(BLOG_BLOCK_WORDS)).callout[tone];
  return (
    <aside aria-label={label} className={`flex gap-4 rounded-lg border-[1.5px] border-solid px-6 py-5.5 ${box}`}>
      <TrailIcon name={icon} size={26} className={`mt-0.5 flex-none ${iconColor}`} />
      <div className="flex min-w-0 flex-col gap-1">
        <p className="font-bold text-charcoal">{label}</p>
        <RichText doc={body} className="flex flex-col gap-2.5 text-[17px] leading-[1.65]" />
      </div>
    </aside>
  );
};

/** A checklist in its own card. */
export const BlogChecklist = async ({ heading, items }: { heading: string; items: readonly string[] }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
  <section aria-label={heading || words.checklist} className="flex flex-col gap-3 rounded-lg border border-solid border-line p-6">
    {heading && <h3 className="text-xl! leading-6.5!">{heading}</h3>}
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[17px] leading-[1.6]">
          <TrailIcon name="check" size={22} className="flex-none text-rhodo" />
          {item}
        </li>
      ))}
    </ul>
  </section>
  );
};

/** "Ask us" in the middle of a blog: the heading typed in the editor, WhatsApp and email (each only with its detail in Site settings). */
export const BlogCta = async ({ heading, buttonText, message }: { heading: string; buttonText: string; message: string }) => {
  const [{ phoneDisplay, email }, words] = await Promise.all([getSiteSettings(), localWords(BLOG_BLOCK_WORDS)]);
  if (!phoneDisplay && !email) return null;

  return (
    <aside aria-label={heading} className="flex flex-wrap items-center justify-between gap-6 rounded-lg bg-rhodo p-6 md:p-9">
      <div className="min-w-0 flex-[1_1_320px]">
        <p className="text-[26px] leading-[1.25] font-bold text-white md:text-[28px]">{heading}</p>
        <p className="mt-2 text-base leading-[1.6] text-on-rhodo-muted">{words.replies}</p>
      </div>
      <div className="actions max-sm:w-full">
        {phoneDisplay && (
          <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" className={`${ON_RED} bg-white text-rhodo hover:bg-rhodo-tint hover:text-rhodo-deep`}>
            <WhatsAppLogo />
            {buttonText}
          </a>
        )}
        {email && (
          <a href={getEmailUrl({ subject: heading, body: message })} rel="nofollow" className={`${outlineOnDarkButton} focus-visible:outline-white`}>
            <TrailIcon name="mail" />
            {words.emailUs}
          </a>
        )}
      </div>
    </aside>
  );
};

export const BlogQuote = ({ text }: { text: string }) => (
  <blockquote className="border-0 border-l-4 border-solid border-rhodo py-1 pl-5">
    <p className="text-2xl leading-[1.4] font-bold text-charcoal">“{text}”</p>
  </blockquote>
);
