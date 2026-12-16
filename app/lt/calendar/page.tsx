import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "lt",
  title: "Kalendorius | rt18_formula1",
  description: "Formulės 1 lenktynių kalendorius su treniruočių, kvalifikacijos ir lenktynių laikais.",
});

export default async function LithuanianCalendarPage() {
  return <CalendarWithLanguage language="lt" />;
}
