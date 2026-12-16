import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "新闻";
  const description =
    "rt18_formula1 的 Formula 1 新闻文章。新闻原文为日语，中文版暂以日语原文显示。";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "zh",
    title: `${title}｜rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
