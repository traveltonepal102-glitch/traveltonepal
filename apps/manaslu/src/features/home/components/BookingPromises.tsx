import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/** Each promise's icon, in the order of the words. */
const ICONS: readonly TrailIconName[] = ["shield", "users", "heart"];

/** Under the booking card: what you can count on. */
export const BookingPromises = async () => {
  const { promises } = await localWords(TREK_PAGE_WORDS);
  return (
    <ul className="flex flex-col gap-2.5 rounded-[14px] bg-stone px-5 py-4 text-[15px] leading-5.5">
      {promises.map((promise, index) => (
        <li key={promise.title} className="flex items-start gap-2.5">
          <TrailIcon name={ICONS[index] ?? "check"} className="mt-0.5 text-forest" />
          <span>
            <strong className="font-semibold text-ink">{promise.title}</strong> {promise.text}
          </span>
        </li>
      ))}
    </ul>
  );
};
