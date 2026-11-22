import type { TrailIconName } from "@/components/ui/TrailIcon";

/** The admin's icons (Material names: field guide topics, question and packing groups, the promises) drawn with this website's own icons. */
const ICONS: Record<string, TrailIconName> = {
  wb_twilight: "sun",
  wb_sunny: "sun",
  cottage: "home",
  restaurant: "heart",
  soup_kitchen: "heart",
  route: "route",
  nordic_walking: "route",
  map: "map",
  health_and_safety: "shield",
  medical_services: "shield",
  emergency: "shield",
  fitness_center: "trend",
  payments: "tag",
  description: "doc",
  info: "check",
  calendar_month: "calendar",
  event: "calendar",
  backpack: "mountain",
  // Packing groups.
  footprint: "route",
  water_drop: "drop",
  apparel: "sun",
  // Promises (Pages › About).
  shield_person: "users",
  support_agent: "users",
  price_check: "tag",
  tune: "trend",
  chat: "mail",
  volunteer_activism: "heart",
  verified: "check",
  landscape: "mountain",
  hiking: "route",
  star: "star",
  temple_buddhist: "home",
  groups: "users",
};

/** The website's icon for one of the editor's; a document for any it doesn't know. */
export const trailIconOf = (icon: string | undefined): TrailIconName => ICONS[icon ?? ""] ?? "doc";
