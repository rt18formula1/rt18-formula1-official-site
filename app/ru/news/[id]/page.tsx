import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Новости";
  const description =
    "Новостные статьи о Формуле-1 от rt18_formula1. Статьи изначально публикуются на японском языке и в русской версии показываются в оригинале.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "ru",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
