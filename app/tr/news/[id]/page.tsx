import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Haberler";
  const description =
    "rt18_formula1'den Formula 1 haber makaleleri. Makaleler başlangıçta Japonca yayımlanır ve Türkçe sürümde özgün hâliyle gösterilir.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "tr",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
