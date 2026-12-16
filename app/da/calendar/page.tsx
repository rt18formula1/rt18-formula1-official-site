import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "da",
  title: "Kalender | rt18_formula1",
  description: "Formel 1-løbskalender med tider for træning, kvalifikation og løb.",
});

export default async function DanishCalendarPage() {
  return <CalendarWithLanguage language="da" />;
}
