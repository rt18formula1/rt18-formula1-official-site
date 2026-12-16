import { CalendarWithLanguage } from "@/components/calendar-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "ko",
  title: "캘린더 | rt18_formula1",
  description: "연습 주행, 예선, 레이스 시간을 포함한 포뮬러 1 레이스 캘린더입니다.",
});

export default async function KoreanCalendarPage() {
  return <CalendarWithLanguage language="ko" />;
}
