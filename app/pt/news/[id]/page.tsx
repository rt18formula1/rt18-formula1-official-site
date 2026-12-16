import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Notícias";
  const description =
    "Artigo de notícias de Fórmula 1 de rt18_formula1. Os artigos são publicados originalmente em japonês; na versão em português, são exibidos em seu idioma original.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "pt",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
