import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "pl",
  title: "Kalendarz | rt18_formula1",
  description: "Kalendarz wyścigów Formuły 1 z godzinami treningów, kwalifikacji i wyścigu.",
});

export default async function PolishCalendarPage() {
  return <CalendarWithLanguage language="pl" />;
}
