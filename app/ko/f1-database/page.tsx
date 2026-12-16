import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "ko",
  title: "F1 데이터베이스 | rt18_formula1",
  description: "포뮬러 1 데이터베이스: 캘린더, 레이스 결과, 드라이버와 팀.",
});

export { default } from "@/app/f1-database/page";
