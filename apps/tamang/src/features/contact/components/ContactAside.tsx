import Image from "next/image";

import { localWords } from "@/lib/i18n/localWords";

import { CONTACT_WORDS } from "../contactWords";
import type { ContactPageContent } from "../types";
import { OfficeCard } from "./OfficeCard";
import { TimeDifferenceCard } from "./TimeDifferenceCard";

type ContactAsideProps = { page: Pick<ContactPageContent, "timeZones" | "timeNote"> };

/**
 * Beside the form (design: Contact, aside; it stays in view from 1100px and comes before the form below that): our
 * office, "Nepal is ahead of you" and a tip for a quicker answer.
 */
export const ContactAside = async ({ page }: ContactAsideProps) => {
  const { office, time } = await localWords(CONTACT_WORDS);
  return (
    <aside aria-label={office.label} className="flex min-w-0 flex-[1_1_300px] flex-col gap-4 max-[1099px]:order-first min-[1100px]:sticky min-[1100px]:top-5 min-[1100px]:max-w-95">
      <OfficeCard />
      <TimeDifferenceCard page={page} />
      <div className="flex items-center gap-3.5 rounded-md bg-mist px-5 py-4">
        <Image src="/brand/roof-mark.png" alt="" width={400} height={131} sizes="56px" className="h-auto w-14 flex-none" />
        <p className="text-[15px] leading-normal">
          <strong>{time.tipLead}</strong>
          {time.tip}
        </p>
      </div>
    </aside>
  );
};
