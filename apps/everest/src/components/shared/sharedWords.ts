import { defineWords } from "@/lib/i18n/words";

/**
 * The shared components' own words (screen-reader labels, buttons): Breadcrumbs, PageLoading, RichText's tables,
 * PageSectionLinks, OfficeMap and ClampedText. German addresses the visitor as "du".
 */
export const SHARED_COMPONENT_WORDS = defineWords({
  de: {
    breadcrumb: "Brotkrümelnavigation",
    loading: "Seite wird geladen …",
    table: "Tabelle, seitlich scrollbar",
    onThisPage: "Auf dieser Seite",
    map: {
      title: (label: string) => `Google Maps: ${label}`,
      show: "Karte anzeigen",
      open: "In Google Maps öffnen",
      note: "Beim Anzeigen der Karte wird eine Verbindung zu Google Maps hergestellt. Dabei wird deine IP-Adresse übermittelt.",
    },
    readMore: "Weiterlesen",
    readLess: "Weniger anzeigen",
  },
  en: {
    breadcrumb: "Breadcrumb",
    loading: "Loading the page…",
    table: "Table, scrolls sideways",
    onThisPage: "On this page",
    map: {
      title: (label: string) => `Google Maps: ${label}`,
      show: "Show the map",
      open: "Open in Google Maps",
      note: "Showing the map connects to Google Maps, which can see your IP address.",
    },
    readMore: "Read more",
    readLess: "Read less",
  },
});
