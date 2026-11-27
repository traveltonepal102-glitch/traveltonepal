import { TrailIcon } from "@/components/ui/TrailIcon";

import type { BlogTocLink } from "../types";

/** "In this guide" folded above the article where there is no room beside it (phones and tablets). */
export const BlogTocFolded = ({ links }: { links: readonly BlogTocLink[] }) => (
  <details className="group rounded-lg border border-solid border-line bg-snow lg:hidden">
    <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 px-5 font-bold text-ink [&::-webkit-details-marker]:hidden">
      In this guide
      <TrailIcon name="chevron" size={18} className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
    </summary>
    <ol className="m-0 flex list-none flex-col px-5 pt-0 pb-3">
      {links.map((link) => (
        <li key={link.id}>
          <a href={`#${link.id}`} className="flex min-h-10.5 items-center gap-2.5 text-[15px] leading-5 font-medium text-ink no-underline hover:text-rust">
            <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-panda" />
            {link.label}
          </a>
        </li>
      ))}
    </ol>
  </details>
);
