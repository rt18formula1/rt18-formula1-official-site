import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "sk",
  title: "Kalendár | rt18_formula1",
  description: "Kalendár pretekov Formuly 1 s časmi tréningov, kvalifikácie a pretekov.",
});

export default async function SlovakCalendarPage() {
  return <CalendarWithLanguage language="sk" />;
}
