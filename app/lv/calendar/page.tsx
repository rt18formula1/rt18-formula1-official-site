import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "lv",
  title: "Kalendārs | rt18_formula1",
  description: "Formulas 1 sacīkšu kalendārs ar treniņu, kvalifikācijas un sacīkšu laikiem.",
});

export default async function LatvianCalendarPage() {
  return <CalendarWithLanguage language="lv" />;
}
