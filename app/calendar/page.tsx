import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "ja",
  title: "カレンダー｜rt18_formula1",
  description: "F1のレース日程、練習走行、予選、決勝の時刻を確認できるレースカレンダーです。",
});

export default async function CalendarPage() {
  return <CalendarWithLanguage language="ja" />;
}
