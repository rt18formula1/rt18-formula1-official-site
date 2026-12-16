import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "ko",
  title: "뉴스 | rt18_formula1",
  description: "rt18_formula1의 최신 포뮬러 1 뉴스, 레이스 결과와 순위입니다. 글은 원래 일본어로 게시됩니다.",
});

export { default } from "@/app/news/page";
