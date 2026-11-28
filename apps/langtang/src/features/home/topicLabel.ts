/** The short word beside a "Useful info" topic (design: Food, Accommodation, Insurance…), from the icon the trek editor gave it. */
const LABELS: Record<string, string> = {
  wb_twilight: "Season",
  wb_sunny: "Weather",
  cottage: "Lodges",
  restaurant: "Food",
  soup_kitchen: "Food",
  route: "Route",
  nordic_walking: "Route",
  map: "Map",
  health_and_safety: "Safety",
  medical_services: "Health",
  emergency: "Insurance",
  fitness_center: "Fitness",
  payments: "Cost",
  description: "Permits",
  calendar_month: "Planning",
  event: "Planning",
  backpack: "Packing",
  temple_buddhist: "Culture",
  groups: "People",
};

/** "Good to know" for an icon it doesn't know. */
export const topicLabelOf = (icon: string | undefined) => LABELS[icon ?? ""] ?? "Good to know";
