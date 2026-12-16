import NewsPageClient from "@/components/news-page-client";
import { getNewsAlbumsMapping, getNewsList, getAlbumsByType } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/news",
  language: "ja",
  title: "ニュース｜rt18_formula1",
  description: "F1の最新ニュース、レース結果、予選結果を発信するrt18_formula1のニュース一覧です。",
});

export const dynamic = "force-dynamic";
export const revalidate = 60;

export default async function NewsPage() {
  const [news, albums, mapping] = await Promise.all([
    getNewsList(),
    getAlbumsByType("backnumber"),
    getNewsAlbumsMapping(),
  ]);

  return <NewsPageClient news={news} albums={albums} mapping={mapping} />;
}
