"use client";

import { Icon } from "@ttn/ui/icon";
import type { IconName } from "@ttn/ui/icon";
import { useEffect, useState } from "react";

type CopyTextButtonProps = {
  label: string;
  /** Worked out on click (the instructions are long). */
  text: () => string;
  icon?: IconName;
  className: string;
};

type CopyState = "idle" | "copied" | "failed";

/** Copies a text to the clipboard and says so for a moment. */
export const CopyTextButton = ({ label, text, icon = "content_copy", className }: CopyTextButtonProps) => {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text());
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      <Icon name={state === "copied" ? "check" : icon} />
      {state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy: try again" : label}
    </button>
  );
};
