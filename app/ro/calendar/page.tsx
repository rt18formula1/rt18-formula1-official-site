import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "ro",
  title: "Calendar | rt18_formula1",
  description: "Calendarul curselor Formula 1, cu orele antrenamentelor, calificărilor și cursei.",
});

export default async function RomanianCalendarPage() {
  return <CalendarWithLanguage language="ro" />;
}
