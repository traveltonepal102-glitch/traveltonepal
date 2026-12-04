import type { BlogArticle } from "../types";

/** The guide's key facts at a glance, as the admin typed them (white tiles with hairlines, as the design's cards). Left out without any. */
export const BlogFacts = ({ facts }: { facts: BlogArticle["facts"] }) => {
  if (facts.length === 0) return null;

  return (
    <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-2.5">
      {facts.map((fact) => (
        <div key={fact.label} className="rounded-md border border-solid border-line bg-snow px-4 py-3.5">
          <dt className="text-[13px] leading-5 text-muted">{fact.label}</dt>
          <dd className="m-0 font-display text-[19px] leading-[1.3] font-semibold text-ink">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
};
