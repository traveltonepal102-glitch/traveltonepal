"use client";

import { useActiveSection } from "@/hooks/useActiveSection";

import { sectionNumber } from "../legalPages";

type LegalTocProps = { label: string; sections: readonly { id: string; heading: string }[]; textLang?: string };

/** "On this page" beside the text: each section with its number, the one being read marked in red. */
export const LegalToc = ({ label, sections, textLang }: LegalTocProps) => {
  const { active, jumpTo } = useActiveSection(sections.map((section) => section.id));
  const current = active ?? sections[0]?.id;

  return (
    <nav aria-labelledby="legal-toc-h" className="flex flex-col gap-3">
      <p id="legal-toc-h" className="text-eyebrow font-semibold tracking-[0.2em] text-muted uppercase">
        {label}
      </p>
      <ol lang={textLang} className="flex flex-col">
        {sections.map((section, index) => {
          const isActive = section.id === current;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => jumpTo(section.id)}
                className={`flex min-h-10 items-baseline gap-2 border-0 border-l-2 border-solid px-3 py-2 text-[15px] leading-5 font-semibold no-underline hover:text-rhodo ${isActive ? "border-rhodo text-rhodo" : "border-line text-text"}`}
              >
                <span className="flex-none text-rhodo">{sectionNumber(index)}</span>
                {section.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
