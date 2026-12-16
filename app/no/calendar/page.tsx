import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "no",
  title: "Kalender | rt18_formula1",
  description: "Formel 1-løpskalender med tider for trening, kvalifisering og løp.",
});

export default async function NorwegianCalendarPage() {
  return <CalendarWithLanguage language="no" />;
}
