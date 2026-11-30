import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { GuideHelpBox } from "@ttn/config/guideHelpBox";

import { outlineOnDarkButton, pandaButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";

/**
 * The help box beside the article (design: Article, "Not sure the trek is for you?"), worded per guide in the admin on
 * night: WhatsApp and email, both starting with the same words. A way left blank in Site settings is left out, and
 * with neither so is the box.
 */
export const BlogHelpBox = async ({ box, blogTitle }: { box: GuideHelpBox; blogTitle: string }) => {
  const [{ phoneDisplay, email }, words] = await Promise.all([getSiteSettings(), localWords(BLOG_ARTICLE_WORDS)]);
  if (!phoneDisplay && !email) return null;

  return (
    <section aria-labelledby="blog-help-h" className="flex flex-col gap-2.5 rounded-lg bg-night p-5 text-on-night">
      <h2 id="blog-help-h" className="text-xl! leading-snug! font-bold! text-snow">
        {box.heading}
      </h2>
      <p className="text-[15px] leading-[1.55] text-on-night-muted">{box.text}</p>
      <div className="mt-1 flex flex-col gap-2">
        {phoneDisplay && (
          <a href={getWhatsAppUrl(box.message)} target="_blank" rel="nofollow noopener" className={`${pandaButton} w-full`}>
            <WhatsAppLogo />
            {words.askOnWhatsApp}
          </a>
        )}
        {email && (
          <a href={getEmailUrl({ subject: words.emailSubject(blogTitle), body: box.message })} rel="nofollow" className={`${outlineOnDarkButton} w-full`}>
            <TrailIcon name="mail" />
            {words.emailUs}
          </a>
        )}
      </div>
    </section>
  );
};
