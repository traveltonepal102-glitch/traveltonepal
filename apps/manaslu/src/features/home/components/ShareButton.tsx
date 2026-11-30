"use client";

import { useState } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { SMALL_PART_WORDS } from "../words/clientWords";

type ShareStatus = "idle" | "copied" | "failed";

/** Shares the page with the phone's share sheet, else copies its address. */
export const ShareButton = ({ title, className }: { title: string; className: string }) => {
  const words = useWords(SMALL_PART_WORDS).share;
  const [status, setStatus] = useState<ShareStatus>("idle");

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      // Closing the share sheet rejects: that isn't an error.
      await navigator.share({ title, url }).catch(() => undefined);
      return;
    }
    const copied = await navigator.clipboard?.writeText(url).then(() => true, () => false);
    setStatus(copied ? "copied" : "failed");
    window.setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <button type="button" onClick={share} aria-live="polite" className={`${className} cursor-pointer`}>
      <TrailIcon name={status === "copied" ? "check" : "share"} />
      {words[status]}
    </button>
  );
};
