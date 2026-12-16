import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "ru",
  title: "Календарь | rt18_formula1",
  description: "Календарь гонок Формулы-1, включая время свободных заездов, квалификаций и гонок.",
});

export default async function RussianCalendarPage() {
  return <CalendarWithLanguage language="ru" />;
}
