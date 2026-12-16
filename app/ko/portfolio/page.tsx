import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "ko",
  title: "포트폴리오 | rt18_formula1",
  description: "rt18_formula1의 F1 팬아트와 일러스트 포트폴리오입니다.",
});

export { default } from "@/app/portfolio/page";
