import { defineWords } from "@/lib/i18n/words";

/**
 * The shared components' own words (screen-reader labels, buttons): Breadcrumbs, InnerPageBanner, PageLoading,
 * RichText's tables, SocialLinks, OfficeMap and ClampedText. German addresses the visitor as "Sie".
 */
export const SHARED_COMPONENT_WORDS = defineWords({
  en: {
    home: "Home",
    breadcrumb: "Breadcrumb",
    loading: "Loading the page…",
    table: "Table, scrolls sideways",
    social: (site: string) => `${site} on social media`,
    socialProfile: (site: string, network: string) => `${site} on ${network}`,
    map: {
      title: (label: string) => `Google Maps: ${label}`,
      heading: "Office map from Google Maps",
      note: "Loads after a click or with “External media” allowed in the cookie settings.",
      show: "Show the map",
    },
    readMore: "Read more",
    readLess: "Read less",
  },
  de: {
    home: "Startseite",
    breadcrumb: "Brotkrümelnavigation",
    loading: "Seite wird geladen …",
    table: "Tabelle, seitlich scrollbar",
    social: (site: string) => `${site} in den sozialen Medien`,
    socialProfile: (site: string, network: string) => `${site} auf ${network}`,
    map: {
      title: (label: string) => `Google Maps: ${label}`,
      heading: "Bürokarte von Google Maps",
      note: "Wird nach einem Klick geladen oder wenn „Externe Medien“ in den Cookie-Einstellungen erlaubt sind.",
      show: "Karte anzeigen",
    },
    readMore: "Weiterlesen",
    readLess: "Weniger anzeigen",
  },
});
