import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomePoint } from "../types";

type PointListProps = { points: readonly HomePoint[]; icon: "check" | "close"; iconClass: string };

/** A list of "Title: text" points, each with its icon, parted by hairlines (design: what's covered, what's not). */
export const PointList = ({ points, icon, iconClass }: PointListProps) => (
  <ul className="m-0 flex list-none flex-col p-0">
    {points.map((point) => (
      <li key={point.title} className="flex gap-3 border-0 border-t border-solid border-line py-2.75">
        <span aria-hidden="true" className={`mt-0.5 inline-flex size-5 flex-none items-center justify-center rounded-full border-[1.5px] border-solid ${iconClass}`}>
          <TrailIcon name={icon} size={14} />
        </span>
        <p className="m-0 text-[15px] leading-5.75 text-muted">
          <strong className="text-base font-semibold text-charcoal">
            {point.title}
            {point.text && ":"}
          </strong>{" "}
          {point.text}
        </p>
      </li>
    ))}
  </ul>
);
