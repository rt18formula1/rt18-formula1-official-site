import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "pt",
  title: "Calendário | rt18_formula1",
  description: "Calendário de corridas de Fórmula 1 com os horários de treinos livres, classificação e corrida.",
});

export default async function PortugueseCalendarPage() {
  return <CalendarWithLanguage language="pt" />;
}
