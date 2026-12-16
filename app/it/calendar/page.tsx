import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "it",
  title: "Calendario | rt18_formula1",
  description: "Calendario delle gare di Formula 1 con gli orari di prove libere, qualifiche e gara.",
});

export default async function ItalianCalendarPage() {
  return <CalendarWithLanguage language="it" />;
}
