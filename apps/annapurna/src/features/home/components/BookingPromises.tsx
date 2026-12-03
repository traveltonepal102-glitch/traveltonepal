import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/** Each promise's icon and tint, in the order of the words. */
const LOOKS: readonly { icon: TrailIconName; tint: string }[] = [
  { icon: "shield", tint: "bg-azure" },
  { icon: "users", tint: "bg-ember" },
  { icon: "heart", tint: "bg-whatsapp" },
];

/** The navy band under the top of the page: what you can count on, on every trek. */
export const BookingPromises = async () => {
  const { promises } = await localWords(TREK_PAGE_WORDS);
  return (
    <section aria-label={promises.label} className="bg-navy text-snow">
      <ul className="wrap grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
        {promises.items.map((promise, index) => {
          const look = LOOKS[index] ?? LOOKS[0];
          return (
            <li key={promise.title} className="flex items-start gap-3.5 py-6 pr-6">
              <span aria-hidden="true" className={`inline-flex size-11 flex-none items-center justify-center rounded-xl ${look.tint}`}>
                <TrailIcon name={look.icon} size={22} />
              </span>
              <span className="flex flex-col">
                <strong className="font-semibold">{promise.title}</strong>
                <span className="text-[15px] leading-5.5 text-on-navy-muted">{promise.text}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
