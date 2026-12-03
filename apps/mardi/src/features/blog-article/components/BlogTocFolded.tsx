import { TrailIcon } from "@/components/ui/TrailIcon";

import type { BlogTocLink } from "../types";

/** "On this page" (`label`, in the page's language) folded above the reading text on phones and tablets, where the sidebar comes only after the article. */
export const BlogTocFolded = ({ links, label }: { links: readonly BlogTocLink[]; label: string }) => (
  <details className="group rounded-[10px] border border-solid border-rule bg-snow px-4.5 lg:hidden">
    <summary className={`eyebrow flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-label [&::-webkit-details-marker]:hidden`}>
      {label}
      <TrailIcon name="chevron" size={20} className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
    </summary>
    <ol className="flex flex-col pb-3">
      {links.map((link) => (
        <li key={link.id}>
          <a href={`#${link.id}`} className="flex min-h-11 items-center border-0 border-l-2 border-solid border-rule px-3 text-base leading-[1.4] text-text-soft no-underline hover:border-forest hover:text-night">
            {link.label}
          </a>
        </li>
      ))}
    </ol>
  </details>
);
