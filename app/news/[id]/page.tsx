import NewsDetailClient from "@/components/news-detail-client";
import { getNewsById, getPortfolioByIds, getAdjacentNews } from "@/lib/supabase-queries";
import { notFound } from "next/navigation";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "ニュース";
  const description =
    ((item ? item.body_ja || item.body_en : "") || "").replace(/\[portfolio:[a-f0-9-]+\]/g, "").slice(0, 160) ||
    "rt18_formula1のF1ニュース記事です。";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "ja",
    title: `${title}｜rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export const dynamic = "force-dynamic";
export const revalidate = 60;

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const newsItem = await getNewsById(id);
  
  if (!newsItem) {
    notFound();
  }

  const { prev, next } = await getAdjacentNews(newsItem.published_at);

  // Parse body for embedded portfolio items [portfolio:uuid]
  const bodyText = newsItem.body_en || "";
  const portfolioIds = (bodyText.match(/\[portfolio:([a-f0-9-]+)\]/g) || [])
    .map(m => m.match(/\[portfolio:([a-f0-9-]+)\]/)![1]);
  
  const embeddedPortfolio = portfolioIds.length > 0 
    ? await getPortfolioByIds(portfolioIds)
    : [];
  
  return (
    <NewsDetailClient 
      newsItem={newsItem} 
      embeddedPortfolio={embeddedPortfolio} 
      prev={prev} 
      next={next} 
    />
  );
}
