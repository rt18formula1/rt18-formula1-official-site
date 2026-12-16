import { HomeWithLanguage } from "@/components/home-server";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/",
  language: "ja",
  title: "rt18_formula1｜F1ファンアート・イラストと最新ニュース",
  description:
    "rt18_formula1は、F1のファンアート・イラストと、最新のF1ニュースやレースカレンダーを発信するサイトです。",
});

export default async function Home() {
  return <HomeWithLanguage language="ja" />;
}
