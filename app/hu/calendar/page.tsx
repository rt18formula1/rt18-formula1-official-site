import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "hu",
  title: "Naptár | rt18_formula1",
  description: "Forma–1-versenynaptár az edzések, az időmérő és a futam időpontjaival.",
});

export default async function HungarianCalendarPage() {
  return <CalendarWithLanguage language="hu" />;
}
