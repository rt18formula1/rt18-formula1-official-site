import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "fi",
  title: "Kalenteri | rt18_formula1",
  description: "Formula 1 -kilpailukalenteri harjoitusten, aika-ajon ja kilpailun aikatauluineen.",
});

export default async function FinnishCalendarPage() {
  return <CalendarWithLanguage language="fi" />;
}
