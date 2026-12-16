import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "nl",
  title: "Kalender | rt18_formula1",
  description: "Formule 1-racekalender met tijden voor vrije trainingen, kwalificatie en race.",
});

export default async function DutchCalendarPage() {
  return <CalendarWithLanguage language="nl" />;
}
