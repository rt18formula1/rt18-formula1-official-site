import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "zh",
  title: "rt18_formula1｜F1同人插画与最新新闻",
  description:
    "rt18_formula1 分享 Formula 1 同人插画、最新 F1 新闻与赛事日历。",
});

export default async function ChineseHomePage() {
  return <HomeWithLanguage language="zh" />;
}
