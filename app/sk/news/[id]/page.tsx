import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Novinky";
  const description =
    "Články so správami z Formuly 1 od rt18_formula1. Články sa pôvodne zverejňujú v japončine a v slovenskej verzii sa zobrazujú v pôvodnom jazyku.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "sk",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
