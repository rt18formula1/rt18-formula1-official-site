import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "de",
  title: "Kalender | rt18_formula1",
  description: "Formel-1-Rennkalender mit den Zeiten für Training, Qualifying und Rennen.",
});

export default async function GermanCalendarPage() {
  return <CalendarWithLanguage language="de" />;
}
