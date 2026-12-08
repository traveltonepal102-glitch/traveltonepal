import { TrailIcon } from "@/components/ui/TrailIcon";

import type { BlogArticle } from "../types";

/** The blog's key facts at a glance, as the admin typed them: a strip under the photo, one cell each (design: Article). */
export const BlogFacts = ({ facts }: { facts: BlogArticle["facts"] }) => (
  <dl className="grid gap-px overflow-hidden rounded-b-lg border border-t-0 border-solid border-line bg-line sm:grid-cols-2 lg:grid-flow-col lg:grid-cols-none lg:auto-cols-fr">
    {facts.map((fact) => (
      <div key={fact.label} className="flex items-center gap-3 bg-white px-5 py-4.5 sm:max-lg:last:odd:col-span-2">
        <span aria-hidden="true" className="inline-flex size-10.5 flex-none items-center justify-center rounded-brand bg-rhodo-tint text-rhodo">
          <TrailIcon name={fact.icon} size={21} />
        </span>
        <div className="min-w-0">
          <dt className="text-xs leading-4 font-semibold tracking-[0.16em] text-muted uppercase">{fact.label}</dt>
          <dd className="mt-1 text-[17px] leading-5.5 font-bold text-charcoal">{fact.value}</dd>
        </div>
      </div>
    ))}
  </dl>
);
