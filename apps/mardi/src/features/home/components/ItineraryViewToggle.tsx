"use client";

import { useState } from "react";

import { useWords } from "@/lib/i18n/useWords";

import { CLIENT_WORDS } from "../words/clientWords";

type View = "outline" | "detailed";

const VIEWS: readonly View[] = ["outline", "detailed"];

/**
 * "Outline" and "Detailed" over the days (design: V2Home `.seg`): folds every day or opens them all. The days stay
 * native <details> rendered on the server (their text is in the HTML either way); this only opens or closes them.
 */
export const ItineraryViewToggle = ({ listId }: { listId: string }) => {
  const words = useWords(CLIENT_WORDS).itineraryView;
  const [view, setView] = useState<View>("outline");

  const show = (next: View) => {
    setView(next);
    document.getElementById(listId)?.querySelectorAll("details").forEach((day) => {
      day.open = next === "detailed";
    });
  };

  return (
    <div role="group" aria-label={words.label} className="inline-flex gap-0.5 rounded-full border border-solid border-line bg-snow p-0.75">
      {VIEWS.map((option) => {
        const isPressed = option === view;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isPressed}
            aria-controls={listId}
            onClick={() => show(option)}
            className={`min-h-10 cursor-pointer rounded-full border-0 px-4 font-body text-[13px] leading-none font-bold ${isPressed ? "bg-forest text-snow" : "bg-transparent text-text hover:text-forest"}`}
          >
            {words[option]}
          </button>
        );
      })}
    </div>
  );
};
