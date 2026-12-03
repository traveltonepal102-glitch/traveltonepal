import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { buttonClass } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localWords } from "@/lib/i18n/localWords";
import { SITE_NAME } from "@/lib/site";

import { BLOGS_WORDS } from "../blogsWords";

/**
 * "Planning a trek?" as the last cell of the blog grid (an `li`): WhatsApp and email, each only when Site settings has
 * it, their message in the page's language.
 */
export const BlogPlanCard = async () => {
  const [{ phoneDisplay, email }, { plan: words }] = await Promise.all([getSiteSettings(), localWords(BLOGS_WORDS)]);
  if (!phoneDisplay && !email) return null;

  return (
    <li className={`card border-tint-line bg-tint flex flex-col justify-center gap-2.5 p-5.5`}>
      <p className={`eyebrow text-forest`}>{words.eyebrow}</p>
      <h3 className="text-xl leading-[1.3]">{words.heading}</h3>
      <p className="text-small text-muted">{words.text}</p>
      <p className="mt-1 flex flex-wrap gap-2">
        {phoneDisplay && (
          <a href={getWhatsAppUrl(words.message)} target="_blank" rel="nofollow noopener" className={buttonClass("whatsapp", "small")}>
            <WhatsAppLogo size={16} />
            WhatsApp
          </a>
        )}
        {email && (
          <a href={getEmailUrl({ subject: words.emailSubject(SITE_NAME), body: words.message })} rel="nofollow" className={buttonClass("outline", "small")}>
            {words.email}
          </a>
        )}
      </p>
    </li>
  );
};
