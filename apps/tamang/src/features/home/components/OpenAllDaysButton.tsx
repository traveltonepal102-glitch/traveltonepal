"use client";

import { useEffect, useState } from "react";

import { useWords } from "@/lib/i18n/useWords";

import { OPEN_ALL_DAYS_WORDS } from "../words/itineraryWords";
import { LINE_BUTTON } from "./tripStyles";

const daysIn = (listId: string) => [...(document.getElementById(listId)?.querySelectorAll("details") ?? [])];

/**
 * "Open all days" / "Close all days" (design: Main, beside the itinerary's heading): opens or closes every day of the
 * list at once. Each day is a <details>, so it also opens on its own, and the button's words follow what is open.
 */
export const OpenAllDaysButton = ({ listId }: { listId: string }) => {
  const words = useWords(OPEN_ALL_DAYS_WORDS);
  const [isAllOpen, setIsAllOpen] = useState(false);

  useEffect(() => {
    const list = document.getElementById(listId);
    const update = () => setIsAllOpen(daysIn(listId).every((day) => day.open));
    // "toggle" doesn't bubble: listening while it goes down to the day hears every one.
    list?.addEventListener("toggle", update, true);
    return () => list?.removeEventListener("toggle", update, true);
  }, [listId]);

  const toggleAll = () => {
    const shouldOpen = !daysIn(listId).every((day) => day.open);
    for (const day of daysIn(listId)) day.open = shouldOpen;
  };

  return (
    <button type="button" onClick={toggleAll} aria-controls={listId} className={LINE_BUTTON}>
      {isAllOpen ? words.closeAll : words.openAll}
    </button>
  );
};
