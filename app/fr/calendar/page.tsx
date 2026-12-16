import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "fr",
  title: "Calendrier | rt18_formula1",
  description: "Calendrier des courses de Formule 1 avec les horaires des essais, des qualifications et de la course.",
});

export default async function FrenchCalendarPage() {
  return <CalendarWithLanguage language="fr" />;
}
