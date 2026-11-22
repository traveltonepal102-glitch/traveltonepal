import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomePoint } from "../types";

type PointListProps = {
  points: readonly HomePoint[];
  /**
   * `check`: a forest tick, the bold title then its text in muted (highlights, who the trek suits, tips). `yes` and
   * `no`: a green tick or a red cross before "Title: text" (what is included and what is not).
   */
  mark: "check" | "yes" | "no";
  className?: string;
};

/** A title the editor typed without an end mark gets a full stop before its text ("Up close (6,993 m). The Fishtail…"). */
const withStop = (title: string) => (/[.!?:…]$/.test(title) ? title : `${title}.`);

const MARKS = {
  check: { icon: "check", look: "text-forest [stroke-width:2.6]" },
  yes: { icon: "check", look: "text-yes [stroke-width:2.6]" },
  no: { icon: "close", look: "text-no [stroke-width:2.4]" },
} as const;

/** A ticked list of points (design: Highlights, Cost breakdown); a point without text shows its title alone. */
export const PointList = ({ points, mark, className = "" }: PointListProps) => {
  const { icon, look } = MARKS[mark];
  const isColonList = mark !== "check";

  return (
    <ul className={`m-0 flex list-none flex-col p-0 ${isColonList ? "gap-2.25" : "gap-2.5"} ${className}`}>
      {points.map((point) => (
        <li key={point.title} className="flex gap-2.5">
          <TrailIcon name={icon} size={18} className={`mt-1 ${look}`} />
          <p className="m-0 [--text-measure:none]">
            <strong className="font-bold text-night">
              {isColonList || !point.text ? point.title : withStop(point.title)}
              {isColonList && point.text && ":"}
            </strong>
            {point.text && " "}
            {point.text && <span className={isColonList ? undefined : "text-muted"}>{point.text}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
};
