import PortfolioPageClient from "@/components/portfolio-page-client";
import { getPortfolioList, getAlbumsByType, getPortfolioAlbumsMapping } from "@/lib/supabase-queries";
import { MOCK_DEV_PROJECT } from "@/lib/dev-project/mock";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "ja",
  title: "ポートフォリオ｜rt18_formula1",
  description: "rt18_formula1のF1ファンアート・イラスト作品一覧です。",
});

export const dynamic = "force-dynamic";
export const revalidate = 60;

export default async function PortfolioPage() {
  const [portfolio, albums, mapping] = await Promise.all([
    getPortfolioList(),
    getAlbumsByType("portfolio"),
    getPortfolioAlbumsMapping(),
  ]);

  return (
    <PortfolioPageClient 
      portfolio={portfolio} 
      albums={albums} 
      mapping={mapping} 
      devProjects={[MOCK_DEV_PROJECT]}
    />
  );
}
