"use client";

import { TrailIcon } from "@/components/ui/TrailIcon";

/** "Download as PDF": opens the print dialog, where visitors save the page as a PDF (the print view leaves out the menus). */
export const PrintButton = ({ label, className }: { label: string; className: string }) => (
  <button type="button" onClick={() => window.print()} className={`${className} cursor-pointer`}>
    <TrailIcon name="doc" />
    {label}
  </button>
);
