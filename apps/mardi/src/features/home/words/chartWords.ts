import { defineWords } from "@/lib/i18n/words";

/** The altitude profile's words (its card, the curve's description for screen readers and the days along the bottom). */
export const CHART_WORDS = defineWords({
  en: {
    title: "Altitude profile",
    max: (altitude: string) => `Max ${altitude}`,
    scrolls: "Altitude profile, scrolls sideways",
    /** "Altitude each night: Pokhara 822 m, …, day hike to Mardi Himal Base Camp at 4,500 m, …". */
    described: (points: string) => `Altitude each night: ${points}`,
    dayHike: (place: string, altitude: string) => `day hike to ${place || "the high point"} at ${altitude}`,
    night: (place: string, day: number, altitude: string) => `${place || `day ${day}`} ${altitude}`,
    /** A day's number along the bottom ("D3"). */
    axisDay: (day: number) => `D${day}`,
  },
  de: {
    title: "Höhenprofil",
    max: (altitude: string) => `Max. ${altitude}`,
    scrolls: "Höhenprofil, seitlich scrollbar",
    described: (points: string) => `Höhe jeder Nacht: ${points}`,
    dayHike: (place: string, altitude: string) => `Tagesausflug: ${place || "höchster Punkt"} auf ${altitude}`,
    night: (place: string, day: number, altitude: string) => `${place || `Tag ${day}`} ${altitude}`,
    axisDay: (day: number) => `T${day}`,
  },
});
