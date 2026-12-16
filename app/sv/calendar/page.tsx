import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "sv",
  title: "Kalender | rt18_formula1",
  description: "Formel 1-loppskalender med tider för träning, kval och lopp.",
});

export default async function SwedishCalendarPage() {
  return <CalendarWithLanguage language="sv" />;
}
