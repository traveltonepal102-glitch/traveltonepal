import { SiteImage } from "@/components/ui/SiteImage";
import { getContactPage } from "@/features/contact/services/contactRepository";
import { localWords } from "@/lib/i18n/localWords";

import { replyTimeText } from "../replyTime";
import type { HomeCompany } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/**
 * Who plans the trip, under the price card (design: Main, the trip-planner card): the founder from Pages › About with
 * their photo, name and role, and how soon they reply on WhatsApp (Pages › Contact). A blank part is left out; nothing
 * without a founder.
 */
export const TripPlannerCard = async ({ founder }: { founder: HomeCompany["founder"] }) => {
  if (!founder) return null;
  const [{ replyTimes }, { planner: words }] = await Promise.all([getContactPage(), localWords(TREK_PAGE_WORDS)]);
  const reply = replyTimeText(replyTimes.whatsApp);

  return (
    <section aria-label={words.label} className="flex items-center gap-3.5 rounded-md border border-solid border-line bg-snow px-4.5 py-4">
      {founder.photo && (
        <span className="relative size-13 flex-none overflow-hidden rounded-full bg-sand">
          <SiteImage image={founder.photo} sizes="52px" className="object-cover" />
        </span>
      )}
      <p className="flex flex-col text-sm text-muted">
        <strong className="font-display text-[17px] leading-[1.3] font-semibold text-ink">{founder.name}</strong>
        {founder.role && <span>{founder.role}</span>}
        {reply && <span>{words.replies(reply)}</span>}
      </p>
    </section>
  );
};
