import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "bg",
  title: "Календар | rt18_formula1",
  description: "Календар на състезанията от Формула 1 с часове на тренировките, квалификацията и състезанието.",
});

export default async function BulgarianCalendarPage() {
  return <CalendarWithLanguage language="bg" />;
}
