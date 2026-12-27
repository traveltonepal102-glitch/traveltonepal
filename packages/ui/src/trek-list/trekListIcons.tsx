import type { ReactNode } from "react";

import { Icon } from "../icon";
import type { IconName } from "../icon";

/** Drawn in the page: a region website's own sprite doesn't hold these. */
export const trekListIcon = (name: IconName, size = 18) => <Icon name={name} size={size} isInline fill="currentColor" className="flex-none" />;

/** The icons of the list's browser-side parts, drawn on the server so the whole icon set never reaches the browser. */
export const TREK_LIST_ICONS = {
  filters: trekListIcon("tune", 20),
  close: trekListIcon("close", 18),
  search: trekListIcon("search", 24),
  all: trekListIcon("hiking", 16),
  popular: trekListIcon("star", 16),
  short: trekListIcon("timer", 16),
  easy: trekListIcon("health_and_safety", 16),
  high: trekListIcon("altitude", 16),
} satisfies Record<string, ReactNode>;

export type TrekListIcons = Record<keyof typeof TREK_LIST_ICONS, ReactNode>;
