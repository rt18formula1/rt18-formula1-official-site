import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = item ? item.title_ja || item.title_en : "Actualités";
  const description =
    "Article d’actualité Formule 1 de rt18_formula1. Les articles sont publiés à l’origine en japonais ; dans la version française, ils sont affichés dans leur langue d’origine.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "fr",
    title: `${title} | rt18_formula1`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
