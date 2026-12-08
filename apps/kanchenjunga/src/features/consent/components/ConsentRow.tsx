import { useId } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";

type ConsentRowProps = { icon: TrailIconName; name: string; text: string; isOn: boolean; onToggle?: () => void };

/**
 * One kind of cookie on the charcoal choices panel, with its switch (52×30, inside a 44px target); without `onToggle`
 * it is always on and can't be changed.
 */
export const ConsentRow = ({ icon, name, text, isOn, onToggle }: ConsentRowProps) => {
  const nameId = useId();
  const textId = useId();
  const track = !onToggle ? "bg-white/25" : isOn ? "bg-rhodo" : "bg-on-charcoal-muted";
  return (
    <li className="flex items-center gap-4.5 border-0 border-t border-solid border-white/15 py-5.5">
      <span aria-hidden="true" className="inline-flex size-11.5 flex-none items-center justify-center rounded-brand bg-white/10 text-white">
        <TrailIcon name={icon} size={22} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span id={nameId} className="text-[19px] leading-6 font-bold text-white">
          {name}
        </span>
        <span id={textId} className="text-[15px] leading-5.5 text-on-charcoal-label">
          {text}
        </span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-labelledby={nameId}
        aria-describedby={textId}
        aria-disabled={onToggle ? undefined : true}
        onClick={onToggle}
        className={`group inline-flex min-h-11 flex-none items-center rounded-full border-0 bg-transparent p-0 ${onToggle ? "cursor-pointer" : "cursor-not-allowed"} focus-visible:outline-white`}
      >
        <span aria-hidden="true" className={`relative block h-7.5 w-13 rounded-full transition-colors motion-reduce:transition-none ${track}`}>
          <span className={`absolute top-0.75 size-6 rounded-full bg-white shadow-card transition-[left] motion-reduce:transition-none ${isOn ? "left-6.25" : "left-0.75"}`} />
        </span>
      </button>
    </li>
  );
};
