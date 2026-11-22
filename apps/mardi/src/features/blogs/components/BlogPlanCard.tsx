import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { buttonClass } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { SITE_NAME } from "@/lib/site";

const MESSAGE = "Hello! I'm planning a trek and have a question.";

/** "Planning a trek?" as the last cell of the blog grid (an `li`): WhatsApp and email, each only when Site settings has it. */
export const BlogPlanCard = async () => {
  const { phoneDisplay, email } = await getSiteSettings();
  if (!phoneDisplay && !email) return null;

  return (
    <li className={`card border-tint-line bg-tint flex flex-col justify-center gap-2.5 p-5.5`}>
      <p className={`eyebrow text-forest`}>Planning a trek?</p>
      <h3 className="text-xl leading-[1.3]">Ask a local who walks Mardi every season</h3>
      <p className="text-small text-muted">Tell us your dates and group; we reply with a plan and a clear price.</p>
      <p className="mt-1 flex flex-wrap gap-2">
        {phoneDisplay && (
          <a href={getWhatsAppUrl(MESSAGE)} target="_blank" rel="nofollow noopener" className={buttonClass("whatsapp", "small")}>
            <WhatsAppLogo size={16} />
            WhatsApp
          </a>
        )}
        {email && (
          <a href={getEmailUrl({ subject: `Planning a trek with ${SITE_NAME}`, body: MESSAGE })} rel="nofollow" className={buttonClass("outline", "small")}>
            Email
          </a>
        )}
      </p>
    </li>
  );
};
