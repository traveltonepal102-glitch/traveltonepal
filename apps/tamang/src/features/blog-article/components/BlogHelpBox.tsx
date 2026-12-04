import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { GuideHelpBox } from "@ttn/config/guideHelpBox";

import { outlineButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";

/**
 * The help box beside the article, worded per guide in the admin (the guide editor's "Sidebar"), in the design's white
 * card with the ink-outlined "Ask on WhatsApp" of "The trek" card: WhatsApp and email, both starting with the same words. A way left blank in Site settings is left out, and
 * with neither so is the box.
 */
export const BlogHelpBox = async ({ box, blogTitle }: { box: GuideHelpBox; blogTitle: string }) => {
  const [{ phoneDisplay, email }, words] = await Promise.all([getSiteSettings(), localWords(BLOG_ARTICLE_WORDS)]);
  if (!phoneDisplay && !email) return null;

  return (
    <section aria-labelledby="blog-help-h" className="flex flex-col gap-2.5 rounded-md border border-solid border-line bg-snow px-5 pt-4.5 pb-5">
      <h2 id="blog-help-h" className="text-[19px] leading-[1.3] text-ink">
        {box.heading}
      </h2>
      <p className="text-[15px] leading-normal text-muted">{box.text}</p>
      <div className="mt-1 flex flex-col gap-2">
        {phoneDisplay && (
          <a href={getWhatsAppUrl(box.message)} target="_blank" rel="nofollow noopener" className={`${outlineButton} w-full`}>
            <WhatsAppLogo />
            {words.askOnWhatsApp}
          </a>
        )}
        {email && (
          <a href={getEmailUrl({ subject: words.emailSubject(blogTitle), body: box.message })} rel="nofollow" className={`${outlineButton} w-full`}>
            <TrailIcon name="mail" />
            {words.emailUs}
          </a>
        )}
      </div>
    </section>
  );
};
