
import type { BlogArticle } from "../types";

/** Columns of the strip by how many facts there are, so a row is never left with an empty cell. */
const COLUMNS = ["", "", "sm:grid-cols-2", "sm:grid-cols-3", "sm:grid-cols-2 lg:grid-cols-4"] as const;

/** The blog's key facts as the admin typed them (design: the bordered strip under the cover, its cells divided by hairlines). */
export const BlogFacts = ({ facts }: { facts: BlogArticle["facts"] }) => {
  if (facts.length === 0) return null;

  return (
    <dl className={`mt-4 grid gap-px overflow-hidden rounded-[10px] border border-solid border-rule bg-rule ${COLUMNS[Math.min(facts.length, 4)]}`}>
      {facts.map((fact) => (
        <div key={fact.label} className="bg-snow px-3.5 py-3">
          <dt className={`eyebrow`}>{fact.label}</dt>
          <dd className="mt-0.5 leading-[1.45] font-bold text-night">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
};
