import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "zh",
  title: "日历｜rt18_formula1",
  description: "Formula 1 赛事日历，包含练习赛、排位赛与正赛时间。",
});

export default async function ChineseCalendarPage() {
  return <CalendarWithLanguage language="zh" />;
}
