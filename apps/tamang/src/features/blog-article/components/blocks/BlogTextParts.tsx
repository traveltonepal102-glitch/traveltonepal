import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { outlineOnDarkButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

/** A note in the design's clay-edged white box ("From our guides"); a warning on sand, so the two tell apart. */
const CALLOUT = {
  note: { box: "border-[1.5px] border-rust bg-snow", icon: "doc", iconColor: "text-rust" },
  warning: { box: "border border-line bg-sand", icon: "shield", iconColor: "text-mahogany" },
} as const;

/** A note or a warning, with its label for those who can't see the colour. */
export const BlogCallout = async ({ tone, body }: { tone: "note" | "warning"; body: RichTextDoc }) => {
  const { box, icon, iconColor } = CALLOUT[tone];
  const label = (await localWords(BLOG_BLOCK_WORDS)).callout[tone];
  return (
    <aside aria-label={label} className={`flex gap-4 rounded-md border-solid px-5.5 py-5 ${box}`}>
      <TrailIcon name={icon} size={24} className={`mt-1 flex-none ${iconColor}`} />
      <div className="flex min-w-0 flex-col gap-1">
        <p className="font-display text-[19px] leading-[1.3] font-semibold text-ink">{label}</p>
        <RichText doc={body} className="flex flex-col gap-2.5 text-base leading-6.5" />
      </div>
    </aside>
  );
};

/** A checklist in its own card. */
export const BlogChecklist = async ({ heading, items }: { heading: string; items: readonly string[] }) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={heading || words.checklist} className="card flex flex-col gap-3">
      {heading && <h3 className="text-xl leading-[1.3]">{heading}</h3>}
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-base leading-6.5">
            <span className="mt-0.75 inline-flex size-5 flex-none items-center justify-center rounded-sm bg-rust text-snow">
              <TrailIcon name="check" size={13} />
            </span>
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
    <aside aria-label={heading} className="flex flex-wrap items-center justify-between gap-4 rounded-md bg-night p-5 md:p-6">
      <p className="max-w-[40ch] font-display text-[22px] leading-[1.3] font-semibold text-on-night">{heading}</p>
      <div className="actions max-sm:w-full">
        {phoneDisplay && (
          <a href={getWhatsAppUrl(message)} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
            <WhatsAppLogo />
            {buttonText}
          </a>
        )}
        {email && (
          <a href={getEmailUrl({ subject: heading, body: message })} rel="nofollow" className={outlineOnDarkButton}>
            <TrailIcon name="mail" />
            {words.emailUs}
          </a>
        )}
      </div>
    </aside>
  );
};

export const BlogQuote = ({ text }: { text: string }) => (
  <blockquote className="border-0 border-l-2 border-solid border-rust py-1 pl-5">
    <p className="font-display text-2xl leading-[1.4] font-semibold text-mahogany">“{text}”</p>
  </blockquote>
);
