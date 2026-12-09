"use client";

import { useEffect, useRef } from "react";

import { INERT_SCRIPT_TYPE, SCRIPT_TYPE_ATTRIBUTE } from "./lib/customHtml";

type CustomHtmlProps = {
  /** Made ready by `prepareCustomHtml` (@ttn/ui/lib/customHtml). */
  html: string;
  className?: string;
};

/** A copy of the inert script that the browser runs; the next one waits for an outside file to load. */
const runScript = (inert: HTMLScriptElement) =>
  new Promise<void>((resolve) => {
    const script = document.createElement("script");
    for (const { name, value } of Array.from(inert.attributes)) {
      if (name !== "type" && name !== SCRIPT_TYPE_ATTRIBUTE) script.setAttribute(name, value);
    }
    const type = inert.getAttribute(SCRIPT_TYPE_ATTRIBUTE);
    if (type) script.type = type;
    script.text = inert.text;
    if (script.src) {
      script.async = false;
      script.addEventListener("load", () => resolve(), { once: true });
      script.addEventListener("error", () => resolve(), { once: true });
    }
    inert.replaceWith(script);
    if (!script.src) resolve();
  });

/**
 * A "Custom HTML" section as the admin pasted it. Its scripts run once, in order, after the section is on screen;
 * each runs only once, as it is replaced by the copy that ran (React's double effects in development find none left).
 */
export const CustomHtml = ({ html, className }: CustomHtmlProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scripts = Array.from(ref.current?.querySelectorAll<HTMLScriptElement>(`script[type="${INERT_SCRIPT_TYPE}"]`) ?? []);
    void scripts.reduce((previous, inert) => previous.then(() => runScript(inert)), Promise.resolve());
  }, [html]);

  return <div ref={ref} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};
