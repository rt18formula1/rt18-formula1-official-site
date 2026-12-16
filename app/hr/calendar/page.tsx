import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "hr",
  title: "Kalendar | rt18_formula1",
  description: "Kalendar utrka Formule 1 s vremenima treninga, kvalifikacija i utrke.",
});

export default async function CroatianCalendarPage() {
  return <CalendarWithLanguage language="hr" />;
}
