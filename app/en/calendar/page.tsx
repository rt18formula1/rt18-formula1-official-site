import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "en",
  title: "Calendar | rt18_formula1",
  description: "Formula 1 race calendar with practice, qualifying and race session times.",
});

export default async function EnglishCalendarPage() {
  return <CalendarWithLanguage language="en" />;
}
