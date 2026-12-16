import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "tr",
  title: "Takvim | rt18_formula1",
  description: "Antrenman, sıralama ve yarış saatlerini içeren Formula 1 yarış takvimi.",
});

export default async function TurkishCalendarPage() {
  return <CalendarWithLanguage language="tr" />;
}
