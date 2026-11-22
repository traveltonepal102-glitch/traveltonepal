import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { GuideHelpBox } from "@ttn/config/guideHelpBox";

import { buttonClass } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

/**
 * The help box (design: the sidebar's tint card), worded per blog in the admin; both messages start with the same words.
 * A way left blank in Site settings is left out, and with neither so is the box.
 */
export const BlogHelpBox = async ({ box, blogTitle }: { box: GuideHelpBox; blogTitle: string }) => {
  const { phoneDisplay, email } = await getSiteSettings();
  if (!phoneDisplay && !email) return null;

  return (
    <section aria-labelledby="blog-help-h" className={`card border-tint-line bg-tint px-4.5 py-4`}>
      <h2 id="blog-help-h" className="text-[17px] leading-[1.4]">
        {box.heading}
      </h2>
      <p className="mt-1 text-small text-muted">{box.text}</p>
      <p className="mt-2.5 flex flex-wrap gap-2">
        {phoneDisplay && (
          <a href={getWhatsAppUrl(box.message)} target="_blank" rel="nofollow noopener" className={buttonClass("whatsapp", "small")}>
            <WhatsAppLogo size={16} />
            WhatsApp
          </a>
        )}
        {email && (
          <a href={getEmailUrl({ subject: `Question about: ${blogTitle}`, body: box.message })} rel="nofollow" className={buttonClass("outline", "small")}>
            Email
          </a>
        )}
      </p>
    </section>
  );
};
