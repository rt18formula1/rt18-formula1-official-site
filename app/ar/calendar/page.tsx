import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "ar",
  title: "التقويم | rt18_formula1",
  description: "تقويم سباقات الفورمولا 1، بما في ذلك أوقات التجارب الحرة والتصفيات والسباقات.",
});

export default async function ArabicCalendarPage() {
  return <CalendarWithLanguage language="ar" />;
}
