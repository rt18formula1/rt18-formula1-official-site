import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Noticias";
  const description =
    "Artículo de noticias de Fórmula 1 de rt18_formula1. Los artículos se publican originalmente en japonés; en la versión en español se muestran en su idioma original.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "es",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
