import { SectionHeading } from "@/components/shared/SectionHeading";
import { Tabs } from "@/components/shared/Tabs";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { HeadingLine } from "./HeadingLine";

/**
 * The packing list (design: Main, "packing (tabs)"): a tab per group with its icon and count, and beside them the chosen
 * group's items two across, each with what it is for. Every group is in the page, only hidden.
 */
export const TrekPacking = async ({ packing }: { packing: HomeTrek["packing"] }) => {
  const words = (await localWords(TREK_PAGE_WORDS)).packing;
  return (
    <section aria-labelledby="packing-h" id="packing" className="flex flex-col gap-7">
      <div className="max-w-170">
        <SectionHeading id="packing-h" eyebrow={words.eyebrow} title={packing.heading}>
          <div className="text-base leading-6.75 text-text">
            <HeadingLine doc={packing.line} />
          </div>
        </SectionHeading>
      </div>
      <Tabs
        label={words.tabs}
        tabs={packing.groups.map((group) => ({ title: group.title, icon: group.icon, note: String(group.items.length) }))}
        panels={packing.groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-3.5">
            <h3 className="text-xl! leading-6.5!">{group.title}</h3>
            <ul className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.title} className="flex gap-3 rounded-brand border border-solid border-line bg-white px-4 py-3">
                  <span aria-hidden="true" className="mt-px inline-flex size-5.5 flex-none items-center justify-center rounded-full border-[1.5px] border-solid border-rhodo text-rhodo">
                    <TrailIcon name="check" size={12} />
                  </span>
                  <p className="m-0 text-[15px] leading-5.75 text-muted">
                    <strong className="mb-0.5 block text-base leading-5.5 font-semibold text-charcoal">{item.title}</strong>
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      />
    </section>
  );
};
