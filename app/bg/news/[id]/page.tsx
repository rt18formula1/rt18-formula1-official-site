import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Новини";
  const description =
    "Статии с новини за Формула 1 от rt18_formula1. Статиите се публикуват първоначално на японски и в българската версия се показват в оригиналния си език.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "bg",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
