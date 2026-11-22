import type { HomeGuide } from "../types";

type GuideMetaProps = {
  guide: HomeGuide;
  /** The topic alone (design: the rows beside the first post), or with the date, reading time and author. */
  isTopicOnly?: boolean;
};

/** A blog post's small line (design: Read before you go): its topic in uppercase warm ink, then its date and reading time, and the author. */
export const GuideMeta = ({ guide, isTopicOnly = false }: GuideMetaProps) => {
  const rest = isTopicOnly ? [] : [guide.meta, guide.author].filter(Boolean);
  return (
    <span className="block text-fine text-muted">
      <strong className="font-bold text-sun-ink uppercase">{guide.tag}</strong>
      {rest.map((part) => ` · ${part}`).join("")}
    </span>
  );
};
