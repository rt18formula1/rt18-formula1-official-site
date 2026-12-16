import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "ko",
  title: "rt18_formula1 | F1 팬아트, 일러스트와 최신 뉴스",
  description:
    "rt18_formula1은 포뮬러 1 팬아트와 일러스트, 최신 F1 뉴스와 레이스 캘린더를 전합니다.",
});

export default async function KoreanHomePage() {
  return <HomeWithLanguage language="ko" />;
}
