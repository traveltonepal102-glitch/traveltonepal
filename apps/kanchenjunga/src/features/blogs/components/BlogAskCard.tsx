import { getWhatsAppUrl } from "@ttn/config/contact";

import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { BLOGS_WORDS } from "../blogsWords";

/** "Can't find it?": the red card after the guides, asking on WhatsApp (left out while Settings has no number). */
export const BlogAskCard = async () => {
  const [{ phoneDisplay }, words] = await Promise.all([getSiteSettings(), localWords(BLOGS_WORDS)]);
  if (!phoneDisplay) return null;

  return (
    <aside aria-labelledby="blog-ask-h" className="relative flex min-h-80 flex-col justify-end gap-3.5 overflow-hidden rounded-lg bg-rhodo p-8 text-white md:min-h-95">
      <span aria-hidden="true" className="absolute -top-7.5 -right-7.5 aspect-605/855 w-50 bg-[url(/brand/k-mark-white.svg)] bg-contain bg-no-repeat opacity-14" />
      <p className="relative text-[13px] leading-4.5 font-semibold tracking-[0.2em] uppercase">{words.ask.eyebrow}</p>
      <h3 id="blog-ask-h" className="relative text-[28px]! leading-[1.2]! text-white!">
        {words.ask.title}
      </h3>
      <p className="relative text-base leading-[1.6] text-on-rhodo-muted">{words.ask.text}</p>
      <a
        href={getWhatsAppUrl(words.ask.message)}
        target="_blank"
        rel="nofollow noopener"
        className="relative inline-flex min-h-12 items-center justify-center gap-2.5 self-start rounded-brand bg-white px-6 font-semibold text-rhodo no-underline hover:bg-rhodo-tint hover:text-rhodo-deep focus-visible:outline-white"
      >
        <WhatsAppLogo />
        {words.ask.button}
      </a>
    </aside>
  );
};
