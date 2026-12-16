import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "sl",
  title: "Koledar | rt18_formula1",
  description: "Koledar dirk Formule 1 s časi treningov, kvalifikacij in dirke.",
});

export default async function SlovenianCalendarPage() {
  return <CalendarWithLanguage language="sl" />;
}
