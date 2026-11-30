import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";

/** "Good for the people and places you visit": four practices with their checklists (company practice that rarely changes; the rest of the page is in Pages › About). */
export const ResponsibleSection = async () => {
  const { responsible: words } = await localWords(ABOUT_WORDS);
  return (
    <section id={ABOUT_SECTIONS.responsible} aria-labelledby="responsible-h" className="bg-cream py-10 md:py-12">
      <div className="wrap flex flex-col gap-8">
        <SectionHeading id="responsible-h" title={words.heading}>
          <p className="max-w-[72ch]">{words.text}</p>
        </SectionHeading>
        <ul className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
          {words.practices.map((practice) => (
            <li key={practice.title} className="flex flex-col gap-3 rounded-2xl border border-solid border-line bg-snow p-6">
              <h3 className="text-xl! leading-6.5!">{practice.title}</h3>
              <ul className="flex flex-col gap-2 text-[15px] leading-5.5">
                {practice.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <TrailIcon name="check" size={18} className="mt-0.5 text-maroon" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
