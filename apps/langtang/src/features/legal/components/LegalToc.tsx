"use client";

import { useActiveSection } from "@/hooks/useActiveSection";

import type { LegalSection } from "../types";

/** "On this page" (design: Legal, the sticky list): the numbered sections, the one being read marked as the page scrolls. */
type LegalTocProps = {
  sections: readonly Pick<LegalSection, "id" | "heading">[];
  /** "On this page", in the page's language. */
  label: string;
};

export const LegalToc = ({ sections, label }: LegalTocProps) => {
  const { active, jumpTo } = useActiveSection(sections.map((section) => section.id));
  return (
    <nav aria-labelledby="legal-toc-h" className="flex flex-col gap-0.5 rounded-lg border border-solid border-line bg-snow p-5">
      <span id="legal-toc-h" className="eyebrow pb-2 text-muted!">
        {label}
      </span>
      <ol className="m-0 flex list-none flex-col p-0">
        {sections.map((section, index) => {
          const isCurrent = section.id === active;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => jumpTo(section.id)}
                aria-current={isCurrent ? "location" : undefined}
                className={`flex min-h-10 items-center rounded-sm px-3 py-1.5 text-[15px] leading-snug font-medium no-underline ${
                  isCurrent ? "bg-tint text-mahogany shadow-[inset_3px_0_0_var(--color-panda)]" : "text-ink hover:bg-sand hover:text-ink"
                }`}
              >
                {index + 1}. {section.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
