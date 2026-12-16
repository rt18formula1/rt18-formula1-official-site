import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "es",
  title: "Calendario | rt18_formula1",
  description: "Calendario de carreras de Fórmula 1 con horarios de entrenamientos, clasificación y carrera.",
});

export default async function SpanishCalendarPage() {
  return <CalendarWithLanguage language="es" />;
}
