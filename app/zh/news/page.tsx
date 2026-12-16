import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "zh",
  title: "新闻｜rt18_formula1",
  description: "rt18_formula1 的 Formula 1 最新新闻、比赛结果与排位赛结果。",
});

export { default } from "@/app/news/page";
